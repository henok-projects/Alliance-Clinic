import { clinic } from "@/lib/site-config";

export default function manifest() {
  return {
    name: clinic.name,
    short_name: clinic.shortName,
    description: clinic.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f8f8fa",
    theme_color: "#0b1d52",
    icons: [{ src: "/alliance/logo.png", sizes: "512x512", type: "image/png", purpose: "any" }],
  };
}
