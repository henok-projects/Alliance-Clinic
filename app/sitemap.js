import { siteUrl } from "@/lib/site-config";
import { categories } from "@/foundation/catalog";
import { routes, request } from "@/foundation/content";
export default function sitemap() {
  return [
    "",
    ...routes,
    request,
    "/privacy",
    ...categories.map((id) => "/services/" + id),
  ].flatMap((path) => {
    const languages = {
      en: siteUrl + "/en" + path,
      am: siteUrl + "/am" + path,
    };
    return Object.values(languages).map((url) => ({
      url,
      alternates: { languages },
    }));
  });
}
