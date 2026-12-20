import Link from "next/link";
import Icon from "./icons";
import { services } from "./service-data";

export default function ServiceGrid() {
  return <div className="service-grid">{services.map((service) => <article className="service-card" key={service.id}><div className="service-icon"><Icon name={service.icon} size={40} /></div><h3>{service.title}</h3><p>{service.shortDescription || service.description}</p><Link href={`/services#${service.id}`} className="text-link">Learn More</Link></article>)}</div>;
}
