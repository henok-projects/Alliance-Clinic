import { clinic, copy, type Lang } from "./content";
import { services } from "./services";
import { guide, type Reply } from "./guide";
export function answers(lang: Lang): Reply[] {
  const c = copy[lang],
    base = "/" + lang;
  return [
    {
      answer: [c.schedule, c.urgentVisit, c.afterHours].join("\n"),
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
