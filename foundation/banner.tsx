import type { ReactNode } from "react";
import Image from "next/image";
import type { Lang } from "./content";
import { Slides } from "./slides";
import s from "./banner.module.css";

export function Banner({
  lang,
  home = false,
  photo = 1,
  label,
  title,
  children,
}: {
  lang: Lang;
  home?: boolean;
  photo?: 1 | 2;
  label: ReactNode;
  title: ReactNode;
  children: ReactNode;
}) {
  const image = (id: 1 | 2, first = true) => (
    <Image
      src={"/alliance/clinic-" + id + ".jpg"}
      className={id === 1 ? s.team : s.lab}
      alt=""
      fill
      sizes="100vw"
      fetchPriority={first ? "high" : "low"}
      loading={first ? "eager" : "lazy"}
    />
  );
  return (
    <div className={s.banner} data-home={home}>
      {home ? (
        <Slides lang={lang}>
          {image(1)}
          {image(2, false)}
        </Slides>
      ) : (
        image(photo)
      )}
      <div className={s.inner}>
        <div className={s.label}>{label}</div>
        <h1>{title}</h1>
        {children}
      </div>
    </div>
  );
}
