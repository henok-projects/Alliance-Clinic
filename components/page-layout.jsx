import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";

export default function PageLayout({ children }) {
  return <><SiteHeader />{children}<SiteFooter /></>;
}
