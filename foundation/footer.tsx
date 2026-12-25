import { answers } from "./answers";
import { Panel } from "./panel";
import Image from "next/image";
import Icon from "@/components/icons";
import { clinic, copy, type Lang } from "./content";
import { time } from "./hours";
import { categories } from "./catalog";
import s from "./footer.module.css";
const labels = {
  en: {
    brand: "ALLIANCE",
    sub: "Internal Medicine Specialty Clinic",
    intro:
      "Alliance Internal Medicine Specialty Clinic provides compassionate, patient-centered care for individuals and families in Addis Ababa.",
    quick: "Quick Links",
    links: [
      "Home",
      "Services",
      "Visit",
      "Our Care Team",
      "About Us",
      "Gallery",
      "Contact",
    ],
    services: "Our Services",
    items: [
      "Health Check-ups",
      "Urgent Care",
      "Chronic Care",
      "Diagnostics",
      "Home Medical Care",
    ],
    contact: "Contact Us",
    privacy: "Privacy",
  },
  am: {
    brand: "አላያንስ",
    sub: "የውስጥ ደዌ ስፔሻሊቲ ክሊኒክ",
    intro:
      "አላያንስ በአዲስ አበባ ለግለሰቦችና ለቤተሰቦች በርኅራኄና ታካሚውን ማዕከል ባደረገ መንገድ የጤና አገልግሎት ይሰጣል።",
    quick: "ፈጣን ማገናኛዎች",
    links: ["መነሻ", "አገልግሎቶች", "ጉብኝት", "የሕክምና ቡድናችን", "ስለ እኛ", "ጋለሪ", "ያግኙን"],
    services: "አገልግሎቶቻችን",
    items: [
      "የጤና ምርመራ",
      "አስቸኳይ ሕክምና",
      "የሥር የሰደደ በሽታ ሕክምና",
      "ምርመራ",
      "የቤት ለቤት ሕክምና",
    ],
    contact: "ያግኙን",
    privacy: "ግላዊነት",
  },
};
export function Footer({ lang }: { lang: Lang }) {
  const c = copy[lang],
    l = labels[lang],
    base = "/" + lang;
  const paths = [
    "",
    "/services",
    "/visit",
    "/about#organizational-structure",
    "/about",
    "/about#gallery",
    "/contact",
  ];
  return (
    <footer className={s.footer}>
      <div className={s.columns}>
        <div>
          <a className={s.brand} href={base}>
            <Image src="/alliance/logo.png" width={58} height={58} alt="" />
            <span>
              <strong>{l.brand}</strong>
              {l.sub}
            </span>
          </a>
          <p>{l.intro}</p>
        </div>
        <nav aria-label={l.quick}>
          <h2>{l.quick}</h2>
          {l.links.map((label, i) => (
            <a key={label} href={base + paths[i]}>
              {label}
            </a>
          ))}
        </nav>
        <nav aria-label={l.services}>
          <h2>{l.services}</h2>
          {l.items.map((label, i) => (
            <a
              key={label}
              href={base + "/services/" + categories[[0, 1, 2, 5, 6][i]]}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className={s.contact}>
          <h2>{l.contact}</h2>
          <a href={clinic.map}>
            <Icon name="pin" />
            <span>{c.address}</span>
          </a>
          <a href={"tel:" + clinic.phone}>
            <Icon name="phone" />
            {clinic.number}
          </a>
          <a href={"mailto:" + clinic.email}>
            <Icon name="mail" />
            <span>{clinic.email}</span>
          </a>
          <div>
            <Icon name="clock" />
            <div>
              {lang === "am" && <small>{c.clock}</small>}
              {([1, 6] as const).map((d) => (
                <div key={d}>
                  {d === 1 ? c.week : c.sat} ·{" "}
                  {clinic.hours.week[d]
                    .map((hour) => time(hour, lang))
                    .join(" – ")}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={s.base}>
        <a href={base + "/privacy"}>{l.privacy}</a>
        <a href="#top">{c.top} ↑</a>
      </div>
      <div className={s.shortcuts}>
        <a href={"tel:" + clinic.phone} aria-label={c.call} title={c.phone}>
          <Icon name="phone" size={25} />
        </a>
        <Panel lang={lang} replies={answers(lang)} />
      </div>
    </footer>
  );
}
