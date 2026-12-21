const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://alliancespecialityclinic.com";

export const siteUrl = configuredUrl.replace(/\/$/, "");

export const clinic = {
  name: "Alliance Internal Medicine Specialty Clinic",
  shortName: "Alliance Specialty Clinic",
  phone: "+251966121020",
  email: "info@alliancespecialityclinic.com",
  address: "Ayat 49, in front of Hosea Real State, Addis Ababa, Ethiopia",
  description: "Patient-centered healthcare, specialist consultations, and modern diagnostics in Addis Ababa, Ethiopia.",
};

export const publicRoutes = ["/", "/services", "/departments", "/doctors", "/about", "/gallery", "/contact"];
