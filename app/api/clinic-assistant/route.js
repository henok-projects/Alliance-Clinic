import { clinic } from "@/lib/site-config";

export const runtime = "nodejs";

const recentRequests = new Map();
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 8;
const MAX_MESSAGE_LENGTH = 600;

const emergencyPattern = /chest pain|trouble breathing|difficulty breathing|severe bleeding|unconscious|stroke|seizure|overdose|suicid|self[- ]?harm/i;

const emergencyReply = "This chat cannot help with an emergency. If there is immediate danger or a life-threatening medical concern, contact local emergency services or go to the nearest emergency department now. Do not wait for an online reply.";

const clinicKnowledge = `
Alliance Internal Medicine Specialty Clinic
Location: Ayat 49, in front of Hosea Real State, Addis Ababa, Ethiopia.
Phone: +251 966 121 020.
Email: info@alliancespecialityclinic.com.
Published hours: Monday-Friday, 8:00 AM-6:00 PM; Saturday, 8:00 AM-4:00 PM.
Appointment requests can be sent through the website, but availability must be confirmed by the clinic.
Published care areas: comprehensive health check-ups; urgent-care assessment during clinic hours; diabetes and hypertension support; specialist consultations; family planning and wellness; laboratory, ultrasound, and X-ray diagnostics; home medical care; infection and disease care.
The clinic communicates in Amharic and English.
`;

function getClientKey(request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function isRateLimited(request) {
  const key = getClientKey(request);
  const now = Date.now();
  const timestamps = (recentRequests.get(key) || []).filter((timestamp) => now - timestamp < WINDOW_MS);
  timestamps.push(now);
  recentRequests.set(key, timestamps);
  return timestamps.length > MAX_REQUESTS_PER_WINDOW;
}

function fallbackReply(message) {
  const question = message.toLowerCase();
  if (/(book|appointment|schedule|visit)/.test(question)) return "You can request an appointment from the Contact page. Share your preferred date, time, and service; Alliance will confirm availability before it is booked.";
  if (/(hour|open|close|time|saturday)/.test(question)) return "Alliance lists Monday-Friday, 8:00 AM-6:00 PM, and Saturday, 8:00 AM-4:00 PM. Please call +251 966 121 020 before travelling if you need to confirm availability.";
  if (/(where|location|address|direction|ayat)/.test(question)) return "Alliance is at Ayat 49, in front of Hosea Real State, Addis Ababa. The Contact page includes a directions link.";
  if (/(service|ultrasound|x-ray|laboratory|lab|diagnostic|diabetes|blood pressure)/.test(question)) return "Alliance lists health check-ups, specialist consultations, diabetes and hypertension support, laboratory testing, ultrasound, X-ray, family planning, home medical care, and more. Visit Services to explore the full list or contact the clinic to ask about your situation.";
  if (/(amharic|english|language)/.test(question)) return "Alliance is designed to support communication in Amharic and English. Tell the clinic if language support would make your visit easier.";
  return `I can help you find Alliance services, appointment information, clinic hours, directions, or contact details. For personal medical advice, please contact ${clinic.shortName} directly at +251 966 121 020.`;
}

function extractOutput(payload) {
  if (typeof payload.output_text === "string" && payload.output_text.trim()) return payload.output_text.trim();
  return (payload.output || [])
    .flatMap((item) => item.content || [])
    .filter((content) => content.type === "output_text")
    .map((content) => content.text)
    .join("\n")
    .trim();
}

export async function POST(request) {
  if (request.headers.get("content-type")?.includes("application/json") !== true) return Response.json({ error: "Unsupported request format." }, { status: 415 });
  if (isRateLimited(request)) return Response.json({ error: "Please wait a moment before sending another message." }, { status: 429 });

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request data." }, { status: 400 });
  }

  const message = String(payload?.message || "").trim().slice(0, MAX_MESSAGE_LENGTH);
  if (!message) return Response.json({ error: "Please enter a question." }, { status: 400 });
  if (emergencyPattern.test(message)) return Response.json({ answer: emergencyReply, safety: "emergency", mode: "safety" });

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return Response.json({ answer: fallbackReply(message), mode: "guided" });

  const instructions = `You are the Alliance Care Guide for ${clinic.name}. Help visitors with only the verified clinic information below. You are not a doctor and must not diagnose, triage, interpret symptoms, test results, or medications; recommend treatments; give dosage guidance; or make promises about care, availability, prices, insurance, staff, or emergency services. Never ask for health history, test results, identification, contact details, or other sensitive data. If a question could be urgent, tell the visitor to contact emergency services or go to the nearest emergency department immediately. Explain that an appointment request is not a confirmed appointment. Keep answers under 110 words, use clear and compassionate language, and answer in the visitor's language when possible. If information is not in the verified facts, say that you cannot confirm it and direct the visitor to call the clinic.\n\nVerified facts:\n${clinicKnowledge}`;

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6.3-astra",
        instructions,
        input: message,
        max_output_tokens: 240,
      }),
    });
    if (!response.ok) throw new Error(`OpenAI request failed with status ${response.status}`);
    const output = extractOutput(await response.json());
    if (!output) throw new Error("OpenAI response did not contain text");
    return Response.json({ answer: output.slice(0, 1_400), mode: "ai" });
  } catch (error) {
    console.error("Clinic assistant unavailable", error instanceof Error ? error.message : error);
    return Response.json({ answer: fallbackReply(message), mode: "guided" });
  }
}
