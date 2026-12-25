import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: projectRoot,
  async redirects() {
    const routes = {
      services: "services",
      departments: "services",
      doctors: "about#organizational-structure",
      gallery: "about#gallery",
      about: "about",
      visit: "visit",
      contact: "contact",
      appointment: "appointment",
      privacy: "privacy",
      "services/:slug": "services/:slug",
    };
    return Object.entries(routes).flatMap(([source, target]) =>
      ["am", "en"].map((lang) => ({
        source: "/" + source,
        destination: "/" + lang + "/" + target,
        permanent: ["departments","doctors","gallery"].includes(source),
        ...(lang === "am"
          ? { has: [{ type: "cookie", key: "alliance-language", value: "am" }] }
          : {}),
      })),
    );
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
    ];
  },
};

export default nextConfig;
