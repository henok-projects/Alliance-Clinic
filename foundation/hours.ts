import { clinic, copy, type Lang } from "./content";
const { zone, week, overrides } = clinic.hours;
export function time(hour: number, lang: Lang) {
  const international =
    (hour % 12 || 12) + ":00\u00a0" + (hour < 12 ? "AM" : "PM");
  if (lang === "en") return international;
  return (
    (hour < 12 ? "ጠዋት " : hour === 12 ? "ቀን " : hour < 18 ? "ከሰዓት " : "ማታ ") +
    ((hour + 6) % 12 || 12) +
    ":00 (" +
    international +
    ")"
  );
}
export function status(now: Date, lang: Lang) {
  const c = copy[lang];
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const value = (key: string) =>
    Number(parts.find((p) => p.type === key)?.value);
  const date = new Date(
    Date.UTC(value("year"), value("month") - 1, value("day")),
  );
  for (let i = 0; i < 30; i++, date.setUTCDate(date.getUTCDate() + 1)) {
    const key = date.toISOString().slice(0, 10);
    const slot = key in overrides ? overrides[key] : week[date.getUTCDay()];
    if (!slot) continue;
    const [start, end] = slot;
    if (i > 0)
      return (
        c.next +
        " · " +
        date.toLocaleDateString(lang === "am" ? "am-ET" : "en-US", {
          weekday: "long",
          timeZone: "UTC",
        }) +
        " " +
        time(start, lang)
      );
    if (value("hour") < start) return c.from + " " + time(start, lang);
    if (value("hour") < end) return c.until + " " + time(end, lang);
  }
  return c.confirm;
}
