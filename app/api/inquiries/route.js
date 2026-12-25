import { invalidField } from "@/foundation/booking";
import { clinic } from "@/lib/site-config";

export const runtime = "nodejs";

const recentRequests = new Map();
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 4;
const MAX_FIELD_LENGTH = 2_000;

const formLabels = {
  appointment: "Appointment request",
  contact: "Website enquiry",
  feedback: "Patient feedback",
};

function clean(value, max = MAX_FIELD_LENGTH) {
  return String(value || "")
    .trim()
    .slice(0, max);
}

function isRateLimited(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const key = forwarded?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const attempts = (recentRequests.get(key) || []).filter(
    (timestamp) => now - timestamp < WINDOW_MS,
  );
  attempts.push(now);
  recentRequests.set(key, attempts);
  return attempts.length > MAX_REQUESTS_PER_WINDOW;
}

function formatPayload(type, payload) {
  const fields =
    type === "appointment"
      ? [
          ["Full name", payload.name],
          ["Email", payload.email],
          ["Phone", payload.phone],
          ["Preferred date", payload.date],
          ["Preferred time", payload.time],
          ["Service", payload.service],
          ["Additional notes", payload.message],
        ]
      : type === "feedback"
        ? [
            ["Name", payload.name || "Anonymous"],
            ["Email", payload.email || "Not provided"],
            ["Visit type", payload.visitType],
            [
              "Overall experience",
              payload.rating ? `${payload.rating}/5` : "Not provided",
            ],
            ["Contact permission", payload.mayContact === true ? "Yes" : "No"],
            [
              "Anonymous publication permission",
              payload.mayPublish === true ? "Yes" : "No",
            ],
            ["Feedback", payload.message],
          ]
        : [
            ["Full name", payload.name],
            ["Email", payload.email],
            ["Phone", payload.phone || "Not provided"],
            ["Subject", payload.subject],
            ["Message", payload.message],
          ];

  return fields
    .map(([label, value]) => `${label}: ${clean(value) || "Not provided"}`)
    .join("\n");
}

export async function POST(request) {
  if (
    request.headers.get("content-type")?.includes("application/json") !== true
  )
    return Response.json(
      { error: "Unsupported request format." },
      { status: 415 },
    );
  if (isRateLimited(request))
    return Response.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429 },
    );

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request data." }, { status: 400 });
  }

  const field = invalidField(payload || {});
  if (field)
    return Response.json(
      { field, error: "Check the form and try again." },
      { status: 400 },
    );

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CLINIC_NOTIFICATION_EMAIL || clinic.email;
  if (!apiKey || !from)
    return Response.json(
      { error: "Email delivery has not been configured." },
      { status: 503 },
    );

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: clean(payload.email, 160) || undefined,
      subject: `${formLabels[payload.type]} — ${clinic.shortName}`,
      text: formatPayload(payload.type, payload),
    }),
  });

  if (!response.ok) {
    return Response.json(
      {
        error:
          "We could not send your request. Please call the clinic or try again shortly.",
      },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
