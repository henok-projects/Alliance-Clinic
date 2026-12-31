import Image from "next/image";
import { catalog } from "./catalog";
import type { Lang } from "./content";
import { Count } from "./count";
import Icon from "@/components/icons";
import s from "./overview.module.css";
const impact = [
  {
    value: 16,
    suffix: "k+",
    icon: "users",
    en: "Patients served",
    am: "አገልግሎት ያገኙ ታካሚዎች",
  },
  {
    value: 15,
    suffix: "+",
    icon: "calendar",
    en: "Years of experience",
    am: "የሥራ ልምድ በዓመት",
  },
  {
    value: 98,
    suffix: "%",
    icon: "heart",
    en: "Satisfaction rate",
    am: "የታካሚዎች እርካታ",
  },
  { value: 5, suffix: " ★", icon: "star", en: "Star rating", am: "የኮከብ ደረጃ" },
] as const;
export function Metrics({ lang }: { lang: Lang }) {
  return (
    <section className={s.stats}>
      <h2>{lang === "am" ? "አላያንስ በአጭሩ" : "Alliance at a glance"}</h2>
      <div>
        {impact.map((item) => (
          <div key={item.icon}>
            <Icon name={item.icon} size={28} />
            <Count value={item.value} suffix={item.suffix} />
            <span>{item[lang]}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Directory({ lang, featured = false }: { lang: Lang; featured?: boolean }) {
  return (
    <section className={featured ? s.featured : s.list} id="directory" lang="am">
      {featured && (
        <Image src="/alliance/clinic-1.jpg" alt="" fill sizes="100vw" />
      )}
      <h2>የምንሰጣቸው አገልግሎቶች</h2>
      <ol>
        {catalog.map((item) => (
          <li key={item.id}>
            <a href={"/" + lang + "/services/" + item.category}>
              <b>{item.id}.</b>
              <span>
                {item.am}
                {lang === "en" && item.id !== 13 && (
                  <small lang="en">{item.en}</small>
                )}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
const about = {
  en: {
    heading: "Our Mission, Vision & Values",
    titles: ["Our Mission", "Our Vision", "Our Values"],
    body: [
      "To provide comprehensive, high-quality healthcare services that are accessible, affordable, and delivered with compassion to every patient who walks through our doors.",
      "To be the leading community healthcare provider in Addis Ababa, recognized for medical excellence, innovative practices, and unwavering commitment to patient well-being.",
      "Compassion and dignity, clear communication, evidence-based care and continuous improvement.",
    ],
    facility: "Our facilities",
    intro:
      "At Alliance Internal Medicine Specialty Clinic, we've created a healing environment that combines comfort with cutting-edge technology.",
    items: [
      "Modern consultation rooms designed for patient privacy and comfort",
      "Advanced diagnostic center with digital X-ray and ultrasound equipment",
      "Sterile procedure rooms for minor surgeries and treatments",
      "Fully equipped laboratory for comprehensive testing",
      "24/7 urgent care unit",
      "Comfortable waiting areas designed with patient convenience in mind",
    ],
  },
  am: {
    heading: "ተልዕኮ፣ ራዕይና እሴቶቻችን",
    titles: ["ተልዕኮአችን", "ራዕያችን", "እሴቶቻችን"],
    body: [
      "ወደ ክሊኒካችን ለሚመጣ እያንዳንዱ ታካሚ ሁሉን አቀፍ፣ ጥራት ያለው፣ ተደራሽና ተመጣጣኝ የጤና አገልግሎት በርኅራኄ መስጠት።",
      "በሕክምና ጥራት፣ በፈጠራና ለታካሚዎች ደህንነት ባለን ቁርጠኝነት በአዲስ አበባ ቀዳሚ የማኅበረሰብ ጤና አገልግሎት ሰጪ መሆን።",
      "ርኅራኄና ክብር፣ ግልጽ ግንኙነት፣ በማስረጃ የተደገፈ ሕክምናና ቀጣይነት ያለው መሻሻል።",
    ],
    facility: "የክሊኒካችን መገልገያዎች",
    intro: "በአላያንስ ምቾትንና ዘመናዊ ቴክኖሎጂን ያጣመረ የሕክምና አካባቢ አዘጋጅተናል።",
    items: [
      "የታካሚዎችን ግላዊነትና ምቾት የሚጠብቁ ዘመናዊ የምክክር ክፍሎች",
      "ዲጂታል ኤክስሬይና አልትራሳውንድ ያለው የምርመራ ማዕከል",
      "ለቀላል ቀዶ ሕክምናና ለሌሎች ሕክምናዎች ከጀርም የጸዱ ክፍሎች",
      "ለአጠቃላይ ምርመራ የተሟላ ላቦራቶሪ",
      "በቀን 24 ሰዓት አስቸኳይ ሕክምና የሚሰጥ ክፍል",
      "ለታካሚዎች ምቾት የተዘጋጁ መጠበቂያ ቦታዎች",
    ],
  },
};
export function Purpose({ lang }: { lang: Lang }) {
  const a = about[lang];
  return (
    <section className={s.purpose}>
      <h2>{a.heading}</h2>
      <div>
        {a.titles.map((v, i) => (
          <div key={v}>
            <Icon name={["target", "eye", "heart"][i]} size={32} />
            <h3>{v}</h3>
            <p>{a.body[i]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Facilities({ lang }: { lang: Lang }) {
  const a = about[lang];
  return (
    <div className={s.facility}>
      <h2>{a.facility}</h2>
      <p>{a.intro}</p>
      <ul>
        {a.items.map((v) => (
          <li key={v}>
            <Icon name="check" size={20} />
            {v}
          </li>
        ))}
      </ul>
    </div>
  );
}
