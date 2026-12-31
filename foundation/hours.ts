import type { Lang } from "./content";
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
