type Envelope = { subject: string; text: string; reply?: string };
type Provider = (mail: Envelope) => Promise<number>;
const resend: Provider = async (mail) => {
  const {
    RESEND_API_KEY: key,
    RESEND_FROM_EMAIL: from,
    CLINIC_NOTIFICATION_EMAIL: to,
  } = process.env;
  if (!key || !from || !to) return 503;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: mail.subject,
        text: mail.text,
        reply_to: mail.reply,
      }),
    });
    return response.ok ? 200 : 502;
  } catch {
    return 504;
  }
};
export function deliver(
  data: Record<string, unknown>,
  provider: Provider = resend,
) {
  if (process.env.APPROVED_EMAIL_PROVIDER !== "resend")
    return Promise.resolve(503);
  const feedback = data.type === "feedback",
    book = data.type === "appointment";
  const reply =
    feedback && data.mayContact !== true
      ? undefined
      : String(data.email || "").trim() || undefined;
  const fields = book
    ? ["service", "date", "time", "name", "phone"]
    : feedback
      ? ["message", "mayContact", "mayPublish"]
      : ["name", "message"];
  return provider({
    reply,
    subject: book
      ? "Appointment request (Gregorian, Addis Ababa time)"
      : feedback
        ? "Patient feedback"
        : "Clinic enquiry",
    text:
      fields
        .map((k) => k + " — " + String(data[k] ?? false).trim())
        .join("\n") + (reply ? "\nEmail — " + reply : ""),
  });
}
