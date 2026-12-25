import { copy } from "@/foundation/content";

export default function manifest() {
  return {
    name: copy.en.title,
    short_name: "Alliance",
    description: copy.en.motto,
    start_url: "/",
    display: "standalone",
    background_color: "#f8f8fa",
    theme_color: "#0b1d52",
    icons: [
      {
        src: "/_next/image?url=%2Falliance%2Flogo.png&w=384&q=75",
        sizes: "384x384",
        purpose: "any",
      },
    ],
  };
}
