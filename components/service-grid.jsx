import Link from "next/link";
import Icon from "./icons";
import { services } from "./service-data";

export default function ServiceGrid() {
  return <div className="service-grid">{services.map((service) => <article className="service-card" key={service.id}><div className="service-card-media"><img src={service.image} alt="" /><div className="service-icon"><Icon name={service.icon} size={28} /></div></div><div className="service-card-copy"><h3>{service.title}</h3><p>{service.shortDescription || service.description}</p><Link href={`/services#${service.id}`} className="text-link">Explore service <Icon name="arrow" size={16} /></Link></div></article>)}</div>;
}
