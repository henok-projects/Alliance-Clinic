import "./globals.css";
import MaterialProvider from "@/components/material-provider";
import ScrollEffects from "@/components/scroll-effects";
import ClinicAssistant from "@/components/clinic-assistant";
import { clinic, siteUrl } from "@/lib/site-config";

export const metadata = {
  title: {
    default: "Alliance | Internal Medicine Specialty Clinic",
    template: "%s | Alliance Specialty Clinic",
  },
  description: "International patient-centered healthcare, specialist consultations, and modern diagnostics in Addis Ababa, Ethiopia.",
  metadataBase: new URL(siteUrl),
  applicationName: clinic.name,
  keywords: ["specialty clinic", "healthcare", "Addis Ababa", "diagnostics", "medical consultations"],
  alternates: { canonical: "/" },
  icons: { icon: "/alliance/logo.png", apple: "/alliance/logo.png" },
  openGraph: {
    type: "website",
    locale: "en_ET",
    siteName: "Alliance Internal Medicine Specialty Clinic",
    title: "Alliance | Internal Medicine Specialty Clinic",
    description: "International patient-centered healthcare in Addis Ababa, Ethiopia.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: clinic.name }],
  },
  twitter: { card: "summary_large_image", title: "Alliance | Internal Medicine Specialty Clinic", description: clinic.description, images: ["/opengraph-image"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body><a className="skip-link" href="#main-content">Skip to main content</a><MaterialProvider>{children}<ScrollEffects /><ClinicAssistant /></MaterialProvider></body>
    </html>
  );
}
