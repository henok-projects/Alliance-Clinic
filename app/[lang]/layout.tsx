import { siteUrl, indexable } from "@/lib/site-config";
import { Footer } from "@/foundation/footer";
import Icon from "@/components/icons";
import { ShellRequest } from "@/foundation/selection";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { copy, clinic, routes } from "@/foundation/content";
import { Switch, Menu } from "@/foundation/controls";
import Image from "next/image";
import s from "@/foundation/home.module.css";
const display = localFont({
  src: "../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2",
  weight: "400 600",
  variable: "--display",
});
const body = localFont({
  src: "../../node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--body",
});
const amDisplay = localFont({
  src: "../../foundation/fonts/serif.woff2",
  weight: "500",
  variable: "--am-display",
  preload: true,
});
const amBody = localFont({
  src: "../../foundation/fonts/sans.woff2",
  weight: "400",
  variable: "--am-body",
  preload: true,
});
export const metadata = {
  robots: { index: indexable, follow: indexable },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://alliancespecialityclinic.com",
  ),
};
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "am" }];
}
export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "en" && lang !== "am") notFound();
  const c = copy[lang];
  return (
    <html
      lang={lang}
      className={[
        display.variable,
        body.variable,
        amDisplay.variable,
        amBody.variable,
        s.root,
      ].join(" ")}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalClinic",
              "@id": siteUrl + "/#clinic",
              url: siteUrl,
              ...(clinic.verified
                ? {
                    name: copy.en.title,
                    telephone: clinic.phone,
                    email: clinic.email,
                  }
                : {}),
            }).replace(/</g, "\\u003c"),
          }}
        />
        <div className={s.viewport}>
          <div id="top" />
          <a className={s.skip} href="#main">
            {c.skip}
          </a>
          <div className={s.contactBar}>
            <div className={s.wrap}>
              <a href={"tel:" + clinic.phone}>
                <Icon name="phone" size={17} />
                {clinic.number}
              </a>
              <a href={clinic.map}>
                <Icon name="pin" size={18} />
                <span>{c.address}</span>
              </a>
              <a href={"mailto:" + clinic.email}>
                <Icon name="mail" size={17} />
                <span>{clinic.email}</span>
              </a>
            </div>
          </div>
          <header className={s.header}>
            <div className={s.wrap}>
              <a href={"/" + lang} className={s.brand}>
                <Image src="/alliance/logo.png" width={72} height={72} alt="" />
                <span>
                  <strong>{lang === "am" ? "አላያንስ" : "ALLIANCE"}</strong>
                  <small>
                    {lang === "am"
                      ? "የውስጥ ደዌ ስፔሻሊቲ ክሊኒክ"
                      : "Internal Medicine Specialty Clinic"}
                  </small>
                </span>
              </a>
              <nav>
                <a className={s.homeLink} aria-current="page" href={"/" + lang}>
                  {lang === "am" ? "መነሻ" : "Home"}
                </a>
                {routes.map((r, i) => (
                  <a key={r} href={"/" + lang + r}>
                    {c.nav[i]}
                  </a>
                ))}
              </nav>
              <Switch lang={lang} />
              <ShellRequest lang={lang} />
              <Menu lang={lang} />
            </div>
          </header>
          {children}
          <Footer lang={lang} />
        </div>
      </body>
    </html>
  );
}
