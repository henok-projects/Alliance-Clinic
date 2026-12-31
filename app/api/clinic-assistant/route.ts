import { allowed, jsonBody } from "@/lib/limit";
import { guide, urgent } from "@/foundation/guide";
import { emergency } from "@/foundation/pages";
import { answers } from "@/foundation/answers";
// Optional classification only. Never display generated prose.
async function classify(message: string) {
  const { APPROVED_GUIDE_MODEL, OPENAI_API_KEY: key } = process.env;
  if (!APPROVED_GUIDE_MODEL || !key) return -1;
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      signal: AbortSignal.timeout(5000),
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: APPROVED_GUIDE_MODEL,
        store: false,
        input: message,
        instructions:
          "Return one word for the requested administrative topic: hours, directions, appointments, services or unknown. No medical advice.",
      }),
    });
    if (!response.ok) return -1;
    const word = (await response.json()).output?.[0]?.content?.[0]?.text;
    return ["hours", "directions", "appointments", "services"].indexOf(word);
  } catch {
    return -1;
  }
}
export async function POST(req: Request) {
  const data = await jsonBody(req),
    lang = data?.lang === "am" ? "am" : "en";
  const message = typeof data?.message === "string" ? data.message.trim() : "";
  if (urgent(message))
    return Response.json({ answer: emergency[lang], safety: "emergency" });
  if (!allowed(req, "guide", 8)) return Response.json({}, { status: 429 });
  if (!message || message.length > 600)
    return Response.json({}, { status: 400 });
  const g = guide[lang];
  const exact = g.topics.indexOf(message);
  let i =
    exact >= 0
      ? exact
      : [
          /\b(24[ /-]?(?:7|hrs?)|walk[ -]?ins?|urgent|hours?|open(?:ing)?|closed?|closing|times?|schedule)\b|ሰዓት|ያለቀጠሮ|አስቸኳይ/i,
          /\b(location|address|directions?|map|located)\b|አቅጣጫ|የት|አድራሻ/i,
          /appointment|book|ቀጠሮ/i,
          /service|test|scan|lab|አገልግሎት|ምርመራ/i,
          /contact|phone|call|e-?mail|ስልክ|ላግኝ|ኢሜይል/i,
        ].findIndex((r) => r.test(message));
  if (i < 0 && /where/i.test(message)) i = 1;
  if (i < 0) i = await classify(message);
  return Response.json(answers(lang)[i] ?? { answer: g.help });
}
