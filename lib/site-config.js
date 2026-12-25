const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://alliancespecialityclinic.com";

export const siteUrl = configuredUrl.replace(/\/$/, "");

export const indexable=process.env.SITE_PUBLIC==="true"
