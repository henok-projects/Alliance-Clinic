import { clinic } from "./content";
import { categories } from "./catalog";
const { zone, week, overrides } = clinic.appointmentHours;
export function today(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  return ["year", "month", "day"]
    .map((k) => parts.find((p) => p.type === k)?.value)
    .join("-");
}
export function slots(day: string, now = new Date()) {
  if (!/^\d{4}-\d\d-\d\d$/.test(day)) return [];
  const date = new Date(day + "T00:00:00Z");
  if (
    !Number.isFinite(+date) ||
    date.toISOString().slice(0, 10) !== day ||
    day < today(now)
  )
    return [];
  const range = day in overrides ? overrides[day] : week[date.getUTCDay()];
  if (!range) return [];
  const result: string[] = [];
  for (let h = range[0]; h < range[1]; h++) {
    const slot = String(h).padStart(2, "0") + ":00";
    if (Date.parse(day + "T" + slot + ":00+03:00") > +now) result.push(slot);
  }
  return result;
}
export function ethiopic(day: string) {
  return new Intl.DateTimeFormat("am-ET-u-ca-ethiopic", {
    timeZone: zone,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(day + "T00:00:00Z"));
}
export function invalidField(data: Record<string, unknown>, now = new Date()) {
  const text = (key: string) =>
    typeof data[key] === "string" ? data[key].trim() : "";
  for (const key of ["mayContact", "mayPublish"])
    if (key in data && typeof data[key] !== "boolean") return key;
  for (const key of [
    "name",
    "email",
    "phone",
    "date",
    "service",
    "time",
    "website",
  ])
    if (
      key in data &&
      (typeof data[key] !== "string" || /[\r\n\0]/.test(data[key]))
    )
      return key;
  if (data.website) return "website";
  if (
    typeof data.type !== "string" ||
    !["appointment", "feedback", "contact"].includes(data.type)
  )
    return "type";
  if (data.type === "appointment") {
    if (![...categories, "unsure"].includes(text("service"))) return "service";
    const options = slots(text("date"), now);
    if (!options.length) return "date";
    if (!options.includes(text("time"))) return "time";
    if (
      !/^\+?[\d ()-]+$/.test(text("phone")) ||
      !/^\d{7,15}$/.test(text("phone").replace(/\D/g, ""))
    )
      return "phone";
  } else if (!text("message") || text("message").length > 2000)
    return "message";
  if ((data.type !== "feedback" && !text("name")) || text("name").length > 120)
    return "name";
  if (
    (data.type === "contact" || data.mayContact || text("email")) &&
    (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text("email")) ||
      text("email").length > 160)
  )
    return "email";
  return "";
}
