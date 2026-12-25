import { copy } from "./content";
import { text, language } from "./pages";
import { services } from "./services";
import { siteUrl } from "@/lib/site-config";
import type { Metadata } from "next";
export function metadataFor(
  key:
    | "home"
    | "services"
    | "about"
    | "visit"
    | "appointment"
    | "privacy"
    | "contact",
) {
  return async ({
    params,
  }: {
    params: Promise<{ lang: string; slug?: string }>;
  }): Promise<Metadata> => {
    const { lang, slug } = await params,
      l = language(lang),
      c = copy[l],
      t = text[l],
      item = services.find((s) => s.id === slug)?.[l];
    const path = key === "home" ? "" : "/" + key + (slug ? "/" + slug : "");
    const title =
      (item?.name ??
        (key === "home"
          ? c.city
          : key === "appointment"
            ? c.request
            : t[key])) +
      " · " +
      c.title;
    const description =
      item?.summary ??
      {
        home: c.headline + " " + c.accent,
        visit: c.address,
        appointment: t.intro,
        about: t.story,
        privacy: t.notice[0],
        contact: c.address + " · " + c.phone + " " + c.title,
        services: services
          .slice(0, 4)
          .map((s) => s[l].name)
          .join(" · "),
      }[key];
    const canonical = siteUrl + "/" + l + path;
    return {
      title,
      description,
      alternates: {
        canonical,
        languages: { en: siteUrl + "/en" + path, am: siteUrl + "/am" + path },
      },
      openGraph: {
        title,
        description,
        url: canonical,
        locale: l === "am" ? "am_ET" : "en_ET",
        images: ["/opengraph-image"],
      },
      icons: { icon: "/_next/image?url=%2Falliance%2Flogo.png&w=64&q=75" },
    };
  };
}
