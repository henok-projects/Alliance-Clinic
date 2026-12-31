import Icon from "@/components/icons";
import { text } from "./pages";
import { copy, clinic, type Lang } from "./content";
import s from "./home.module.css";
export function VisitInfo({
  lang,
  link = false,
}: {
  lang: Lang;
  link?: boolean;
}) {
  const c = copy[lang];
  return (
    <section id="visit" className={s.visit}>
      <div className={s.wrap}>
        <h2>{c.visit}</h2>
        <div>
          <Icon name="pin" size={32} />
          <h3>{c.where}</h3>
          <p>{c.address}</p>
          <a href={clinic.map}>{c.directions} ↗</a>
        </div>
        <div>
          <Icon name="clock" size={32} />
          <h3>{c.schedule}</h3>
          <p>{c.urgentVisit} {c.afterHours}</p>
          <a href={"tel:" + clinic.phone}>{c.phone} {clinic.number}</a>
        </div>
        <div>
          <Icon name="file" size={32} />
          <h3>{c.bring}</h3>
          <p>{c.items}</p>
          {link && <a href={"/" + lang + "/visit"}>{text[lang].visit} →</a>}
        </div>
      </div>
    </section>
  );
}
