import PageLayout from "@/components/page-layout";
import PageHero from "@/components/page-hero";
import Icon from "@/components/icons";
import AppointmentForm from "@/components/appointment-form";
import ContactForm from "@/components/contact-form";

export const metadata = { title: "Contact & Appointments" };

const contactDetails = [
  ["pin", "Visit Us", ["Ayat 49", "In front of Hosea Real State, Addis Ababa"]],
  ["phone", "Call Us", ["+251 966 121 020"]],
  ["mail", "Email Us", ["info@alliancespecialityclinic.com"]],
  ["clock", "Working Hours", ["Monday – Friday: 8:00 AM – 6:00 PM", "Saturday: 8:00 AM – 4:00 PM"]],
];

const faqs = [
  ["Do I need an appointment?", "Appointments are recommended, but we also welcome walk-in patients for urgent care during clinic hours. Calling ahead helps us prepare for your visit."],
  ["What languages does the team speak?", "Our team provides care in both Amharic and English so patients and families can better understand their care options."],
  ["What services are available at Alliance?", "We offer check-ups, urgent care, diabetes and hypertension management, specialist consultations, diagnostic imaging, laboratory services, family planning, and home medical care."],
  ["Can I access diagnostics at the clinic?", "Yes. Alliance offers on-site laboratory services together with ultrasound and X-ray imaging to support timely clinical assessment."],
  ["Do you offer care for urgent conditions?", "Our team provides assessment and treatment for urgent health concerns during clinic hours. For life-threatening emergencies, seek immediate emergency care."],
];

function ContactDetail({ icon, detail }) {
  const href = icon === "phone" ? `tel:${detail.replace(/\s/g, "")}` : icon === "mail" ? `mailto:${detail}` : null;
  return <p>{href ? <a className="contact-detail-link" href={href}>{detail}</a> : detail}</p>;
}

export default function ContactPage() {
  return <PageLayout><PageHero title="Contact Alliance" subtitle="We're here to help you take the next step toward better health" /><main id="main-content" className="page-content"><section className="section"><div className="container"><div className="contact-cards">{contactDetails.map(([icon, title, details]) => <article className="contact-card" key={title}><div className="contact-card-title"><Icon name={icon} size={24} /><h3>{title}</h3></div><div>{details.map((detail) => <ContactDetail key={detail} icon={icon} detail={detail} />)}</div></article>)}</div><div className="contact-columns"><section className="form-card"><h2>Send Us a Message</h2><p className="form-intro">Ask a question, request information, or tell us how we can help. Our team will respond using the email address you provide.</p><ContactForm /></section><section className="location-card"><h2>Find Our Clinic</h2><div className="location-map"><div><Icon name="pin" size={48} /><h3>Alliance Specialty Clinic</h3><p>Ayat 49, in front of Hosea Real State, Addis Ababa</p><a className="map-link" href="https://www.google.com/maps/search/?api=1&query=Ayat+49+Hosea+Real+State+Addis+Ababa" target="_blank" rel="noreferrer">Get directions</a></div></div><div className="reach-us"><h3>Planning Your Visit</h3><p>Our clinic is conveniently located at Ayat 49, in front of Hosea Real State. We welcome individuals and families for consultations, diagnostics, and ongoing care.</p></div></section></div></div></section><section id="appointment-section" className="section appointment"><div className="container"><div className="appointment-header"><h2>Request an Appointment</h2><i className="heading-rule" /><p>Tell us your preferred date, time, and service. Our team will confirm availability before your appointment is booked.</p></div><div className="appointment-card"><AppointmentForm /></div></div></section><section className="section"><div className="container"><div className="faq-heading"><h2>Frequently Asked Questions</h2><i className="heading-rule" /><p>Helpful information for planning your visit to Alliance Specialty Clinic.</p></div><div className="faq-list">{faqs.map(([question, answer]) => <article className="faq-item" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div></div></section></main></PageLayout>;
}
