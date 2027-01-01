import { TypedEnding } from "@/foundation/typed-ending";
import { metadataFor } from "@/foundation/metadata";
export const generateMetadata = metadataFor("home");
import { Metrics, Directory } from "@/foundation/overview";
import Icon from "@/components/icons";
import { Art } from "@/foundation/art";
import { Ring } from "@/foundation/ring";
import { services } from "@/foundation/services";
import { text } from "@/foundation/pages";
import Image from "next/image";
import { copy, clinic, request } from "@/foundation/content";
import { VisitInfo } from "@/foundation/visit-info";
import { Journey, Finder, Hours } from "@/foundation/controls";
import s from "@/foundation/home.module.css";

type Props = { params: Promise<{ lang: string }> };
export default async function Home({ params }: Props) {
  const lang = (await params).lang === "am" ? "am" : "en",
    c = copy[lang],
    t = text[lang],
    base = "/" + lang;
  const actions = (
    <div className={s.actions}>
      <a className={s.primary} href={"/" + lang + request}>
        <Icon name="calendar" size={21} />
        {c.request}
      </a>
      <a className={s.secondary} href={"tel:" + clinic.phone}>
        <svg
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <path d="M6 3H3c-2 8 9 20 18 18v-5l-5-2-2 2a17 17 0 0 1-6-6l2-2-2-5Z" />
        </svg>
        {c.call}
      </a>
    </div>
  );
  return (
    <main id="main">
      <div className={s.opening} aria-hidden="true">
        <span>{lang === "am" ? "አላያንስ" : "ALLIANCE"}</span>
      </div>
      <div className={s.hero} data-home="true" data-ring-hero>
        <div className={s.heroPhoto} data-hero-photo aria-hidden="true">
          <Image
            src="/alliance/meeting.webp"
            alt=""
            fill
            sizes="100vw"
            preload
          />
        </div>
        <div className={s.intro}>
          <div className={s.motto}>{c.motto}</div>
          <h1>
            {lang === "en" ? (
              <>
                <span>Consultation</span>,<br />
                <span>tests</span> and <span>follow-up</span>,
              </>
            ) : (
              <>
                <span>ምክክር</span>፣ <span>ምርመራ</span>ና <span>ክትትል</span>
              </>
            )}{" "}
            <TypedEnding key={lang} lang={lang} text={c.accent} />
          </h1>
          {actions}
          <Hours lang={lang} />
        </div>
        <Ring />
      </div>
      <Journey lang={lang} />
      <section className={s.inside}>
        <div className={s.wrap}>
          <figure>
            <Image
              src="/alliance/clinic-1.jpg"
              alt={c.team}
              width={958}
              height={1178}
              sizes="(max-width:760px) 92vw,40vw"
            />
            <figcaption>{c.teamCaption}</figcaption>
          </figure>
          <div>
            <h2>{c.inside}</h2>
            <p>{t.story}</p>
            <p>{c.facility}</p>
            <a href={"/" + lang + "/about"}>{c.nav[2]} →</a>
            <a className={s.galleryLink} href={base + "/about#gallery"}>
              <Image
                src="/alliance/clinic-2.jpg"
                width={230}
                height={230}
                alt={c.lab}
                sizes="(max-width:760px) 30vw, 180px"
              />
              <Image
                src="/alliance/new/IMG_20270101_093021_313.jpg"
                width={1080}
                height={813}
                alt={c.discussion}
                sizes="(max-width:760px) 55vw, 350px"
              />
              <span>{lang === "am" ? "ጋለሪ" : "View gallery"} →</span>
            </a>
          </div>
        </div>
      </section>
      <section className={s.care} id="care">
        <div className={s.wrap}>
          <div className={s.findTitle}>
            <h2>{c.care}</h2>
            <a href={"/" + lang + "/services"}>{c.all} →</a>
          </div>
          <Finder lang={lang} />
        </div>
      </section>
      <Metrics lang={lang} />
      <section className={s.directory}>
        <div className={s.wrap}>
          <h2>{t.browse}</h2>
          <div>
            {services.map((v) => (
              <a href={base + "/services/" + v.id} key={v.id}>
                <Art id={v.id} />
                <div>
                  <strong>{v[lang].name}</strong>
                  <p>{v[lang].summary}</p>
                </div>
                <Icon name="arrow" size={22} />
              </a>
            ))}
          </div>
        </div>
      </section>
      <Directory lang={lang} featured />
      <VisitInfo lang={lang} link />
      <section className={s.reach}>
        <div className={s.wrap}>
          <div>
            <Icon name="message" size={36} />
            <h2>{t.contact}</h2>
            <a href={"tel:" + clinic.phone}>
              <Icon name="phone" size={20} />
              {clinic.number}
            </a>
            <br />
            <a href={"mailto:" + clinic.email}>
              <Icon name="mail" size={20} />
              {clinic.email}
            </a>
            <br />
            <a href={base + "/contact"}>
              {lang === "am"
                ? "መልዕክት ወይም አስተያየት ይላኩ"
                : "Send a message or feedback"}{" "}
              →
            </a>
          </div>
          <div>
            <Icon name="lock" size={36} />
            <h2>{t.privacy}</h2>
            <p>{t.notice[0]}</p>
            <a href={base + "/privacy"}>
              {lang === "am" ? "ተጨማሪ ያንብቡ" : "Read the privacy notice"} →
            </a>
          </div>
        </div>
      </section>
      <section className={s.closing}>
        <div className={s.wrap}>
          <div>
            <Art id="appointment" className={s.desk} />
            <h2>{c.closing}</h2>
            <p>
              {lang === "en"
                ? "Choose a service or “Not sure”, a preferred time and a phone number. Email is optional."
                : "አገልግሎት ወይም “እርግጠኛ አይደለሁም” ይምረጡ። የሚመችዎትን ሰዓትና ስልክ ቁጥር ያስገቡ። ኢሜይል አማራጭ ነው።"}
            </p>
            <p>{t.intro}</p>
            {actions}
          </div>
          <div>
            {c.faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
