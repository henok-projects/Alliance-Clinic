import { Metrics, Directory, Purpose, Facilities } from "./overview";
import Icon from "@/components/icons";
import { Art } from "./art";
import { VisitQuestions } from "./questions";
import { Banner } from "./banner";
import h from "./home.module.css";
import Image from "next/image";
import { notFound } from "next/navigation";
import { copy, clinic } from "./content";
import { text, language, emergency, profiles } from "./pages";
import { Finder, Journey, Hours } from "./controls";
import { VisitInfo } from "./visit-info";
import { Request } from "./selection";
import { services } from "./services";
import { catalog } from "./catalog";
import { Appointment, Contact } from "./forms";
import s from "./interior.module.css";

export type PageName =
  "visit" | "contact" | "privacy" | "about" | "services" | "appointment";
type Params = Promise<{ lang: string; slug?: string }>;
export function page(name: PageName) {
  return async function Page({ params }: { params: Params }) {
    const { lang: code, slug } = await params;
    const lang = language(code),
      c = copy[lang],
      t = text[lang],
      base = "/" + lang;
    const service = services.find((v) => v.id === slug);
    if (slug && !service) notFound();
    const phone = <a href={"tel:" + clinic.phone}>{clinic.number}</a>;
    const email = <a href={"mailto:" + clinic.email}>{clinic.email}</a>;
    const title = service?.[lang].name ?? t[name];
    const photo = (id: 1 | 2) => (
      <figure>
        <Image
          src={"/alliance/clinic-" + id + ".jpg"}
          width={id === 1 ? 958 : 890}
          height={id === 1 ? 1178 : 1175}
          sizes="(max-width:760px) 90vw, 32vw"
          alt={id === 1 ? c.team : c.lab}
        />
        <figcaption>{id === 1 ? c.teamCaption : c.labCaption}</figcaption>
      </figure>
    );
    const warning = (
      <p className={s.warning}>
        <strong>! </strong>
        {emergency[lang]}
      </p>
    );
    function content() {
      if (service) {
        const d = service[lang];
        return (
          <>
            <div className={s.band}>
              <div className={s.path}>
                <Art id={service.id} className={s.detailArt} />
                <h2>{t.includes}</h2>
                {service.id === "urgent-care" && <p>{service[lang].summary}</p>}
                <ul className={s.tests}>
                  {d.includes.map((v) => (
                    <li key={v}>
                      <Icon name="check" size={19} />
                      {v}
                    </li>
                  ))}
                </ul>
                <details>
                  <summary>
                    {lang === "en" ? "Service directory" : "የአገልግሎት ዝርዝር"}
                  </summary>
                  <ul>
                    {catalog
                      .filter((item) => item.category === service.id)
                      .map((item) => (
                        <li key={item.id} lang={item.id === 13 ? "am" : lang}>
                          {item[lang]}
                        </li>
                      ))}
                  </ul>
                </details>
                <h2>
                  <Icon name="file" />
                  {c.bring}
                </h2>
                <p>{c.items}</p>
                <h2>
                  <Icon name="calendar" />
                  {t.next}
                </h2>
                <p>{t.nextText}</p>
                <a href={base + "/visit"}>{t.visit} →</a>
                <h2>
                  <Icon name="stethoscope" />
                  {t.related}
                </h2>
                <div>
                  {service.related.map((id) => (
                    <div key={id}>
                      <a href={base + "/services/" + id}>
                        {services.find((v) => v.id === id)![lang].name} →
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        );
      }
      switch (name) {
        case "services":
          return (
            <>
              <section id="browse" className={h.care}>
                <div className={h.wrap}>
                  <div className={h.findTitle}>
                    <h2>{c.care}</h2>
                    {phone}
                  </div>
                  <Finder lang={lang} />
                </div>
              </section>
              <Directory lang={lang} featured />
              <div className={s.band}>
                <div className={s.index}>
                  <h2>{t.browse}</h2>
                  {services.map((v) => (
                    <a key={v.id} id={v.id} href={base + "/services/" + v.id}>
                      <Art id={v.id} />
                      <strong>{v[lang].name}</strong>
                      <p>{v[lang].summary}</p>
                      <Icon name="arrow" />
                    </a>
                  ))}
                </div>
              </div>
            </>
          );
        case "visit":
          return (
            <>
              <VisitInfo lang={lang} />
              <Journey lang={lang} />
              <div className={s.band}>
                <div className={s.read}>
                  <Icon name="message" size={32} />
                  <h2>{t.faq}</h2>
                  <VisitQuestions lang={lang} />
                  <a href={base + "/contact"}>{t.contact} →</a>
                </div>
              </div>
            </>
          );
        case "about":
          return (
            <>
              <Purpose lang={lang} />
              <Metrics lang={lang} />
              <div className={s.band}>
                <div className={s.split}>
                  {photo(2)}
                  <Facilities lang={lang} />
                </div>
              </div>
              <div id="gallery" className={s.gallery}>
                <h2>{lang === "am" ? "ጋለሪ" : "Gallery"}</h2>
                {photo(1)}
                {photo(2)}
                <div className={s.meetings}>
                  <Image
                    src="/alliance/meeting.webp"
                    width={1920}
                    height={1410}
                    sizes="(max-width:760px) 90vw, 30vw"
                    alt={lang === "am" ? "በስብሰባ ጠረጴዛ ዙሪያ የተቀመጡ ሰዎች" : "Group seated around a conference table"}
                  />
                  <Image
                    src="/alliance/new/-2147483648_-210614.jpeg"
                    width={1080}
                    height={768}
                    sizes="(max-width:760px) 90vw, 30vw"
                    alt={lang === "am" ? "በሰማያዊና ነጭ የግድግዳ ሥዕል ፊት የቆመ ሰው" : "Portrait of a man in front of a blue and white mural"}
                  />
                  <Image
                    src="/alliance/new/IMG_20270101_093021_313.jpg"
                    width={1080}
                    height={813}
                    sizes="(max-width:760px) 90vw, 30vw"
                    alt={c.discussion}
                  />
                </div>
              </div>
              <div className={s.chart} id="organizational-structure">
                <Icon name="users" size={36} />
                <h2>{t.team}</h2>
                <ul>
                  <li>
                    {t.roles[0]}
                    <ul>
                      <li>
                        {t.roles[1]}
                        <ul>
                          {t.roles.slice(2).map((role) => (
                            <li key={role}>{role}</li>
                          ))}
                        </ul>
                      </li>
                    </ul>
                  </li>
                </ul>
                {profiles
                  .filter((p) => p.verified)
                  .map((p) => (
                    <p key={p.name}>
                      {p.name} · {p.role[lang]}
                    </p>
                  ))}
              </div>
            </>
          );
        case "contact":
          return (
            <>
              <div className={s.band}>
                <div id="write" className={s.lead}>
                  <div>
                    <Contact lang={lang} />
                  </div>
                  <aside>
                    <Icon name="pin" size={32} />
                    <h3>{c.where}</h3>
                    <p>{c.address}</p>
                    <a href={clinic.map}>{c.directions} ↗</a>
                  </aside>
                </div>
              </div>
            </>
          );
        case "appointment":
          return (
            <div className={s.lead}>
              <div>
                <div id="start" />
                <Appointment lang={lang} />
              </div>
              <aside>
                <Art id="appointment" className={s.sideArt} />
                <h3>{c.call}</h3>
                {phone}
                <Hours lang={lang} />
                {warning}
              </aside>
            </div>
          );
        case "privacy":
          return (
            <div className={s.read}>
              <div id="notice">
                <Icon name="shield" size={40} />
              </div>
              {t.notice.slice(1).map((v) => (
                <p key={v}>{v}</p>
              ))}
              <div>{phone}</div>
              {email}
            </div>
          );
      }
    }
    return (
      <main id="main" className={s.main}>
        <Banner
          lang={lang}
          title={title}
          label={
            service ? <a href={base + "/services"}>← {c.nav[0]}</a> : c.city
          }
          photo={
            service
              ? service.id === "diagnostics"
                ? 2
                : 1
              : ["services", "appointment", "privacy"].includes(name)
                ? 2
                : 1
          }
        >
          {service ? (
            <>
              {service.id !== "urgent-care" && <p>{service[lang].summary}</p>}
              {service.id === "urgent-care" && (
                <p>
                  <strong>! {emergency[lang]}</strong>
                </p>
              )}
              <Request lang={lang} id={service.id} />
            </>
          ) : (
            <>
              {name === "services" && (
                <>
                  <p>{c.facility}</p>
                  <a className={h.primary} href="#browse">
                    {c.care} ↓
                  </a>
                </>
              )}
              {name === "visit" && (
                <>
                  <p>{c.address}</p>
                  <a className={h.primary} href={clinic.map}>
                    {c.directions} ↗
                  </a>
                  <Hours lang={lang} />
                </>
              )}
              {name === "about" && (
                <>
                  <p>{t.story}</p>
                  <a className={h.primary} href="#organizational-structure">
                    {t.team} ↓
                  </a>
                </>
              )}
              {name === "contact" && (
                <>
                  <div className={s.number}>
                    <Icon name="phone" />
                    {phone}
                  </div>
                  {email}
                  <div>
                    <a className={h.primary} href="#write">
                      {lang === "am" ? "መልዕክት ይላኩ" : "Send a message"} ↓
                    </a>
                  </div>
                  <Hours lang={lang} />
                </>
              )}
              {name === "appointment" && (
                <>
                  <p>{t.intro}</p>
                  <a className={h.primary} href="#start">
                    {lang === "am" ? "ይጀምሩ" : "Start request"} ↓
                  </a>
                </>
              )}
              {name === "privacy" && (
                <>
                  <p>{t.notice[0]}</p>
                  <a className={h.primary} href="#notice">
                    {lang === "am" ? "ተጨማሪ ያንብቡ" : "Read more"} ↓
                  </a>
                </>
              )}
            </>
          )}
        </Banner>
        {content()}
      </main>
    );
  };
}
