import Link from "next/link";
import PageLayout from "@/components/page-layout";
import PageHero from "@/components/page-hero";
import Icon from "@/components/icons";
import { services } from "@/components/service-data";
import AmharicServices from "@/components/amharic-services";

export const metadata = { title: "Medical Services" };

export default function ServicesPage() {
  return <PageLayout><PageHero title="Our Medical Services" subtitle="Complete, coordinated care for individuals and families in one convenient location"><Link className="button button-lg button-white" href="#amharic-services-title">Explore Services</Link></PageHero><main id="main-content" className="page-content"><AmharicServices /><section className="section"><div className="container service-details">{services.map((service, index) => <section style={!service.image ? { gridTemplateColumns: "1fr" } : undefined} id={service.id} key={service.id} className={`service-detail ${index % 2 ? "reverse" : ""}`}><div className="service-detail-copy"><div className="service-title"><Icon name={service.icon} size={48} /><h2>{service.title}</h2></div><p>{service.description}</p><div className="test-panel"><h3>Care Includes:</h3><div className="test-grid">{service.tests.map((test) => <span key={test}><i />{test}</span>)}</div></div><Link className="button" href="/contact#appointment-section">Request an Appointment</Link></div>{service.image && <div className="service-image"><i className="circle tl" /><i className="circle br" /><img src={service.image} alt={service.title} /></div>}</section>)}</div></section></main><section className="service-help"><div className="container"><h2>Not Sure Which Service You Need?</h2><p>Tell us what you need help with and our team will guide you to the right service or consultation.</p><div className="action-row center-actions"><Link href="/contact" className="button button-lg">Contact Us</Link><Link href="/about" className="button button-lg button-outline">Learn About Alliance</Link></div></div></section></PageLayout>;
}
