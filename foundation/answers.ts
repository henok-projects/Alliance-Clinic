import { clinic, copy, type Lang } from "./content";
import { time } from "./hours";
import { services } from "./services";
import { guide, type Reply } from "./guide";
export function answers(lang: Lang): Reply[] {
  const c = copy[lang],
    base = "/" + lang;
  const schedule = ([1, 6] as const)
    .map(
      (i) =>
        (i === 1 ? c.week : c.sat) +
        "\n" +
        clinic.hours.week[i].map((h) => time(h, lang)).join(" – "),
    )
    .join("\n");
  return [
    {
      answer: [schedule, c.urgentVisit, c.afterHours].join("\n"),
      href: "tel:" + clinic.phone,
      label: clinic.number,
    },
    { answer: c.address, href: clinic.map, label: c.directions },
    {
      answer: guide[lang].appointment,
      href: base + "/appointment",
      label: c.request,
    },
    {
      answer: services.map((s) => "• " + s[lang].name).join("\n"),
      href: base + "/services",
      label: c.nav[0],
    },
    {
      answer: clinic.number + "\n" + clinic.email + "\n" + c.address,
      href: base + "/contact",
      label: c.nav[3],
    },
  ];
}
