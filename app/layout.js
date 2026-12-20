import "./globals.css";

export const metadata = {
  title: {
    default: "Alliance | Internal Medicine Specialty Clinic",
    template: "%s | Alliance Specialty Clinic",
  },
  description: "Compassionate, patient-centered healthcare for individuals and families in Addis Ababa, Ethiopia.",
  applicationName: "Alliance Internal Medicine Specialty Clinic",
  keywords: ["specialty clinic", "healthcare", "Addis Ababa", "diagnostics", "medical consultations"],
  openGraph: {
    type: "website",
    locale: "en_ET",
    siteName: "Alliance Internal Medicine Specialty Clinic",
    title: "Alliance | Internal Medicine Specialty Clinic",
    description: "Compassionate, patient-centered healthcare in Addis Ababa, Ethiopia.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><a className="skip-link" href="#main-content">Skip to main content</a>{children}</body>
    </html>
  );
}
