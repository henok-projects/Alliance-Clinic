import { siteUrl } from "@/lib/site-config";
export const metadata = {
  metadataBase: new URL(siteUrl),
  robots: { index: false },
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
