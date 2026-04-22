import { NextRequest, NextResponse } from 'next/server';

type LeadPayload = {
  fullName?: string;
  email?: string;
  company?: string;
  phone?: string;
  industry?: string;
  service?: string;
  message?: string;
  pageUri?: string;
  pageName?: string;
  faxNumber?: string;
};

type CleanLeadPayload = {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  industry: string;
  service: string;
  message: string;
  pageUri: string;
  pageName: string;
  ipAddress: string;
};

function clean(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

function splitName(fullName: string) {
  const parts = fullName.split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return { firstName: '', lastName: '' };
  }

  if (parts.length === 1) {
    return { firstName: parts[0], lastName: '' };
  }

  return {
    firstName: parts.slice(0, -1).join(' '),
    lastName: parts.slice(-1).join(' '),
  };
}

function buildHubSpotFields(payload: CleanLeadPayload) {
  const { firstName, lastName } = splitName(payload.fullName);
  const fields = [
    { name: 'firstname', value: firstName },
    { name: 'lastname', value: lastName },
    { name: 'email', value: payload.email },
    { name: 'company', value: payload.company },
  ];

  if (payload.phone) {
    fields.push({ name: 'phone', value: payload.phone });
  }

  const optionalMappings = [
    { envName: 'HUBSPOT_INDUSTRY_FIELD', value: payload.industry },
    { envName: 'HUBSPOT_SERVICE_FIELD', value: payload.service },
    { envName: 'HUBSPOT_MESSAGE_FIELD', value: payload.message },
  ];

  for (const mapping of optionalMappings) {
    const propertyName = process.env[mapping.envName];
    if (propertyName && mapping.value) {
      fields.push({ name: propertyName, value: mapping.value });
    }
  }

  return fields;
}

async function sendToHubSpot(payload: CleanLeadPayload) {
  const portalId = process.env.HUBSPOT_PORTAL_ID;
  const formId = process.env.HUBSPOT_FORM_ID;
  const accessToken = process.env.HUBSPOT_ACCESS_TOKEN;

  if (!portalId || !formId || !accessToken) {
    return { ok: false, skipped: true, reason: 'HubSpot environment variables are missing.' };
  }

  const endpoint = `https://api.hsforms.com/submissions/v3/integration/secure/submit/${portalId}/${formId}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      submittedAt: Date.now(),
      fields: buildHubSpotFields(payload),
      context: {
        pageUri: payload.pageUri,
        pageName: payload.pageName,
        ipAddress: payload.ipAddress,
      },
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    return {
      ok: false,
      skipped: false,
      reason: `HubSpot returned ${response.status}. ${text}`,
    };
  }

  return { ok: true, skipped: false };
}

async function sendToMake(payload: CleanLeadPayload) {
  const webhookUrl = process.env.MAKE_WEBHOOK_URL;

  if (!webhookUrl) {
    return { ok: false, skipped: true, reason: 'Make webhook is not configured.' };
  }

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      source: 'basinautomated.com',
      submittedAt: new Date().toISOString(),
      lead: payload,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    return {
      ok: false,
      skipped: false,
      reason: `Make returned ${response.status}. ${text}`,
    };
  }

  return { ok: true, skipped: false };
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as LeadPayload;

    if (clean(body.faxNumber)) {
      return NextResponse.json({ ok: true });
    }

    const forwardedFor = request.headers.get('x-forwarded-for') || '';
    const ipAddress = forwardedFor.split(',')[0]?.trim() || '';

    const payload: CleanLeadPayload = {
      fullName: clean(body.fullName),
      email: clean(body.email),
      company: clean(body.company),
      phone: clean(body.phone),
      industry: clean(body.industry),
      service: clean(body.service),
      message: clean(body.message),
      pageUri: clean(body.pageUri) || request.headers.get('referer') || '',
      pageName: clean(body.pageName) || 'Basin Automated Website',
      ipAddress,
    };

    if (!payload.fullName || !payload.email || !payload.company || !payload.industry || !payload.service || !payload.message) {
      return NextResponse.json(
        { error: 'Please complete every required field before sending the form.' },
        { status: 400 },
      );
    }

    const [hubspotResult, makeResult] = await Promise.all([
      sendToHubSpot(payload),
      sendToMake(payload),
    ]);

    if (hubspotResult.ok || makeResult.ok) {
      return NextResponse.json({
        ok: true,
        destinations: {
          hubspot: hubspotResult,
          make: makeResult,
        },
      });
    }

    return NextResponse.json(
      {
        error:
          'The form was received, but no lead destination is configured correctly yet. Check your HubSpot or Make environment variables.',
        details: {
          hubspot: hubspotResult.reason,
          make: makeResult.reason,
        },
      },
      { status: 502 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unexpected server error.',
      },
      { status: 500 },
    );
  }
}
