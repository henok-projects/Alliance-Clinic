import Link from "next/link";
import PageLayout from "@/components/page-layout";
import PageHero from "@/components/page-hero";
import Icon from "@/components/icons";

export const metadata = { title: "About Alliance" };

const careTeam = [
  ["Specialist Doctors", "Coordinated specialty care", "Consultations across multiple disciplines, with thoughtful referral and follow-up support."],
  ["General Practitioners", "Whole-family care", "Comprehensive assessment, preventive care, and guidance for adults and children."],
  ["Laboratory Professionals", "Accurate diagnostics", "Laboratory services delivered by trained professionals to support clinical decisions."],
  ["Nursing & Support Staff", "Comfort at every visit", "Patient care and practical support designed to make each visit respectful and clear."],
];

const careJourney = [
  ["01", "Listen", "We start by understanding your symptoms, health history, questions, and priorities."],
  ["02", "Assess", "Our clinicians combine a careful evaluation with the diagnostic services you may need."],
  ["03", "Guide", "We explain findings and treatment options in clear, practical language."],
  ["04", "Follow Up", "When ongoing care is needed, we coordinate the next steps and support continuity."],
];

export default function AboutPage() {
  return <PageLayout><PageHero title="About Alliance Specialty Clinic" subtitle="Compassionate, coordinated healthcare for families in Addis Ababa" /><main id="main-content" className="page-content">
    <section className="section"><div className="container story-grid"><div className="story-copy"><h2>Your trusted healthcare partner</h2><i className="heading-rule left" /><p>Alliance Internal Medicine Specialty Clinic was created to make quality healthcare more accessible to individuals and families in our community. We bring general practice, specialist consultations, diagnostic services, and continuing care together in one welcoming setting.</p><p>Our approach combines medical expertise with patient-centered communication. We want every person who visits to understand their care, feel respected, and leave with a clear next step.</p><p>From routine prevention to more complex health concerns, our team works to make care coordinated, practical, and compassionate.</p></div><div className="image-decor"><i className="circle tl" /><i className="circle br" /><img src="/alliance/clinic-1.jpg" alt="Alliance clinical team with ultrasound equipment" /></div></div></section>
    <section className="section section-soft"><div className="container"><div className="section-heading"><h2>Our Mission, Vision &amp; Values</h2><i className="heading-rule" /></div><div className="values-grid"><article className="value-card"><h3>Our Mission</h3><p>To provide accessible, high-quality healthcare that is delivered with compassion, clinical care, and respect for every patient.</p></article><article className="value-card"><h3>Our Vision</h3><p>To be a leading community specialty clinic in Addis Ababa, known for patient-centered service, reliable care, and meaningful contributions to community health.</p></article><article className="value-card"><h3>Our Values</h3><ul>{["Compassion and dignity", "Clear communication", "Evidence-based care", "Continuous improvement"].map((item) => <li key={item}><Icon name="star" size={16} /><span>{item}</span></li>)}</ul></article></div></div></section>
    <section className="section"><div className="container"><div className="section-heading"><h2>Our Care Team</h2><i className="heading-rule" /><p>Our clinic brings together qualified professionals who are committed to high standards of care and clear communication.</p></div><div className="team-grid">{careTeam.map(([name, role, bio], index) => <article className="team-card care-role-card" key={name}><img src={index % 2 ? "/alliance/clinic-2.jpg" : "/alliance/clinic-3.jpg"} alt="Alliance clinician at work" /><div><h3>{name}</h3><strong>{role}</strong><p>{bio}</p></div></article>)}</div></div></section>
    <section className="section section-soft"><div className="container"><div className="section-heading"><h2>Our Approach to Care</h2><i className="heading-rule" /><p>Every visit is built around thoughtful assessment, understandable information, and coordinated follow-up.</p></div><div className="timeline">{careJourney.map(([step, title, description]) => <article className="timeline-row" key={step}><div className="timeline-card"><span>{step}</span><h3>{title}</h3><p>{description}</p></div><i className="timeline-dot" /></article>)}</div></div></section>
    <section className="section"><div className="container accreditation-grid"><div className="accreditation-copy"><h2>Care in One Convenient Location</h2><i className="heading-rule left" /><p>Our facility is designed to support a smooth, respectful patient experience. Consultation rooms, diagnostic services, procedure spaces, and a welcoming waiting area help us provide connected care in one location.</p><p>We offer care in Amharic and English, helping patients and families understand their options and feel confident in the decisions they make with their care team.</p><div className="action-row"><Link href="/contact#appointment-section" className="button">Book an Appointment</Link></div></div><aside className="accreditation-panel"><div className="accreditation-badge">ALLIANCE<br />CARE</div><h3>Patient-centered care</h3><p>Clear guidance, coordinated services, and compassionate support for every visit.</p></aside></div></section>
  </main></PageLayout>;
}
