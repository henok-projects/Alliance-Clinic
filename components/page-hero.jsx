export default function PageHero({ title, subtitle, children }) {
  return <section className="page-banner"><div className="container"><div className="page-banner-inner"><span className="page-kicker">Alliance International Care</span><h1>{title}</h1><p>{subtitle}</p>{children}</div></div></section>;
}
