"use client";

import { useState } from "react";
import Link from "next/link";
import { Box, Button, Card, CardContent, Chip, Container, Divider, Paper, Stack, Typography } from "@mui/material";
import Icon from "./icons";

const sectionGrid = (columns) => ({ display: "grid", gridTemplateColumns: columns, gap: { xs: 2, md: 2.5 } });

const news = [
  {
    tag: "Clinic update",
    title: "Alliance Specialty Clinic: Setting a New Standard for Specialty Healthcare",
    text: "Learn how integrated consultations, diagnostics, and follow-up care support a more coordinated patient experience.",
    href: "https://alliancespecialityclinic.com/alliance-specialty-clinic-setting-a-new-standard-for-specialty-healthcare-in-addis-ababa/",
  },
  {
    tag: "Health insight",
    title: "The Importance of Regular Medical Check-ups for a Healthy Life",
    text: "A practical look at how preventive screening and timely consultations can support long-term health.",
    href: "https://alliancespecialityclinic.com/the-importance-of-regular-medical-check-ups-for-a-healthy-life/",
  },
  {
    tag: "Patient guidance",
    title: "When Should You Visit a Specialty Clinic?",
    text: "Understand the role of specialist consultation, on-site testing, and coordinated care when you need answers.",
    href: "https://alliancespecialityclinic.com/when-should-you-visit-a-specialty-clinic-instead-of-a-general-clinic/",
  },
];

const feedbackThemes = [
  ["users", "Clear communication", "We make time to explain next steps in Amharic and English."],
  ["heart", "Respectful care", "Patient dignity, privacy, and comfort guide every visit."],
  ["check", "Follow-up support", "We help patients understand when and how to continue their care."],
];

const feedbackPrompts = [
  ["Clear explanations", "Did our team explain your next steps in a way that was easy to understand?", "Feedback prompt"],
  ["Respectful care", "Tell us what helped you feel comfortable, respected, and listened to during your visit.", "Feedback prompt"],
  ["Waiting experience", "Share a suggestion that could make your appointment or waiting experience better.", "Feedback prompt"],
  ["Follow-up support", "Was it clear what to do after your consultation, test, or treatment?", "Feedback prompt"],
  ["Your recommendation", "What would you like another patient to know about their visit to Alliance?", "Feedback prompt"],
];

const careAreas = [
  ["stethoscope", "General & family care", "Health check-ups, consultations, and practical care for adults and children."],
  ["award", "Specialist care", "Coordinated specialist consultations, skin care, ENT, eye care, and appropriate minor procedures."],
  ["heart", "Chronic care", "Assessment, treatment support, and follow-up for diabetes and hypertension."],
  ["activity", "Urgent care", "Timely assessment and treatment for urgent health concerns during clinic hours."],
  ["home", "Home & referral care", "Home medical care and follow-up or referral coordination when appropriate."],
  ["users", "Family planning & wellness", "Confidential planning, wellness support, and general health guidance."],
];

const facilities = [
  ["users", "Consultation spaces", "Respectful consultations with a focus on privacy, clear communication, and patient comfort."],
  ["flask", "Laboratory services", "Diagnostic tests that help support screening, clinical assessment, and follow-up care."],
  ["scope", "Ultrasound & X-ray", "On-site imaging services to support timely clinical decisions and coordinated care."],
  ["shield", "Minor procedure support", "Prepared clinical spaces for appropriate minor treatments and procedures."],
  ["clock", "Appointment & follow-up", "A practical booking and follow-up pathway designed around each patient’s next step."],
  ["heart", "Patient support", "Amharic and English communication to help patients understand their care options."],
];

function Heading({ eyebrow, title, children, light = false }) {
  return <Box sx={{ maxWidth: 800, mx: "auto", mb: 5, textAlign: "center" }}>
    <Chip label={eyebrow} size="small" color={light ? "secondary" : "primary"} sx={{ mb: 1.5, fontWeight: 800 }} />
    <Typography component="h2" variant="h2" sx={{ color: light ? "common.white" : "text.primary", fontSize: { xs: "2.25rem", md: "3.1rem" }, lineHeight: 1.08 }}>{title}</Typography>
    {children && <Typography sx={{ mt: 2, color: light ? "rgba(255,255,255,.85)" : "text.secondary", fontSize: { xs: "1rem", md: "1.12rem" }, lineHeight: 1.75 }}>{children}</Typography>}
  </Box>;
}

function ChartBox({ label, sublabel, color = "#ffffff" }) {
  return <Paper elevation={0} sx={{ minHeight: 100, p: 2, display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", border: "1px solid", borderColor: "rgba(8,126,139,.2)", bgcolor: color, borderRadius: 2 }}><Typography fontWeight={900} color="text.primary">{label}</Typography>{sublabel && <Typography variant="body2" color="text.secondary" sx={{ mt: .5, lineHeight: 1.45 }}>{sublabel}</Typography>}</Paper>;
}

export function CareExplorer() {
  const [view, setView] = useState("care");
  const items = view === "care" ? careAreas : facilities;
  return <Box component="section" sx={{ py: { xs: 6, md: 9 }, bgcolor: "#f0f8f8" }}><Container><Box sx={{ maxWidth: 820, mx: "auto", textAlign: "center", mb: 4 }}><Chip label="Explore Alliance" color="primary" size="small" sx={{ mb: 1.5, fontWeight: 800 }} /><Typography component="h2" variant="h2" sx={{ fontSize: { xs: "2.2rem", md: "3rem" }, lineHeight: 1.08 }}>Care areas &amp; clinic facilities</Typography><Typography color="text.secondary" sx={{ mt: 1.75, lineHeight: 1.75 }}>Find the care pathway or clinic support that best matches your visit.</Typography><Box sx={{ display: "inline-flex", mt: 3, p: .5, borderRadius: 2, bgcolor: "#dceff0", gap: .5 }}><Button type="button" onClick={() => setView("care")} variant={view === "care" ? "contained" : "text"} color="primary">Care Areas</Button><Button type="button" onClick={() => setView("facilities")} variant={view === "facilities" ? "contained" : "text"} color="primary">Facilities</Button></Box></Box><Box key={view} className="care-explorer-grid" sx={sectionGrid({ xs: "1fr", sm: "1fr 1fr", lg: "repeat(3, 1fr)" })}>{items.map(([icon, title, text]) => <Paper component="article" elevation={0} key={title} sx={{ p: 3, border: "1px solid #dbe8eb", height: "100%", bgcolor: "common.white", transition: "transform .2s ease, box-shadow .2s ease", "&:hover": { transform: "translateY(-4px)", boxShadow: "0 16px 30px rgba(19,35,60,.1)" } }}><Box sx={{ color: "primary.main", display: "flex" }}><Icon name={icon} size={30} /></Box><Typography component="h3" variant="h6" sx={{ mt: 1.5 }}>{title}</Typography><Typography color="text.secondary" variant="body2" sx={{ mt: 1, lineHeight: 1.75 }}>{text}</Typography></Paper>)}</Box><Box textAlign="center" sx={{ mt: 3.5 }}><Button component={Link} href={view === "care" ? "/services" : "/about"} variant="outlined">{view === "care" ? "Explore all services" : "Learn about Alliance"}</Button></Box></Container></Box>;
}

export function PatientFeedback() {
  const cards = [...feedbackPrompts, ...feedbackPrompts];
  return <Box component="section" sx={{ py: { xs: 6, md: 9 }, bgcolor: "#f2f8f8" }}><Container><Heading eyebrow="Patient experience" title="What Our Patients Say">A trustworthy testimonial area should only include feedback that a patient has approved for publication.</Heading><Paper elevation={0} sx={{ p: { xs: 3, md: 4.5 }, border: "1px solid #dbe9e9", borderRadius: 3, background: "linear-gradient(115deg, #ffffff, #ecf9f8)" }}><Box sx={sectionGrid({ xs: "1fr", md: "minmax(0, .9fr) minmax(0, 1.6fr)" })}><Box sx={{ pr: { md: 3 }, borderRight: { md: "1px solid #dbe9e9" } }}><Box sx={{ color: "primary.main", mb: 1 }}><Icon name="heart" size={38} /></Box><Typography component="h3" variant="h5" fontWeight={800}>Patient stories, shared with consent.</Typography><Typography color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.75 }}>This moving patient-voice area is ready for verified comments and suggestions. Publishing only consented feedback protects privacy and keeps the website credible.</Typography><Button component={Link} href="/contact#feedback-section" variant="contained" sx={{ mt: 3 }}>Share Feedback</Button></Box><Box sx={sectionGrid({ xs: "1fr", sm: "repeat(3, 1fr)" })}>{feedbackThemes.map(([icon, title, text]) => <Box key={title} sx={{ px: { sm: 1.5 }, py: 1.5 }}><Box sx={{ color: "primary.main" }}><Icon name={icon} size={26} /></Box><Typography component="h3" fontWeight={900} sx={{ mt: 1.2 }}>{title}</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: .7, lineHeight: 1.65 }}>{text}</Typography></Box>)}</Box></Box></Paper><Box className="patient-voice-marquee" aria-label="Patient feedback prompts" sx={{ mt: 3, overflow: "hidden" }}><Box className="patient-voice-track">{cards.map(([title, text, label], index) => <Paper component="article" elevation={0} className="patient-voice-card" key={`${title}-${index}`} sx={{ flex: "0 0 auto", width: { xs: 270, sm: 330 }, p: 2.5, border: "1px solid #cfe4e5", borderRadius: 2, bgcolor: "common.white" }}><Box sx={{ color: "primary.main", display: "flex" }}><Icon name="heart" size={21} /></Box><Typography component="h3" fontWeight={900} sx={{ mt: 1 }}>{title}</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: .75, lineHeight: 1.65 }}>{text}</Typography><Typography variant="overline" color="primary.main" fontWeight={900} sx={{ display: "block", mt: 1.5, fontSize: ".65rem", letterSpacing: ".1em" }}>{label}</Typography></Paper>)}</Box></Box><Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 2 }}>Moving cards are feedback prompts until approved patient comments are supplied.</Typography></Container></Box>;
}

export function ClinicNews() {
  return <Box component="section" sx={{ py: { xs: 6, md: 9 } }}><Container><Heading eyebrow="Health insights" title="Latest News & Announcements">Updates and practical health information from Alliance Specialty Clinic.</Heading><Box sx={sectionGrid({ xs: "1fr", md: "repeat(3, 1fr)" })}>{news.map((item, index) => <Card component="article" key={item.title} sx={{ display: "flex", flexDirection: "column", overflow: "hidden", height: "100%", border: "1px solid #e2eaef", boxShadow: "0 15px 34px rgba(19,35,60,.08)" }}><Box sx={{ minHeight: 132, p: 3, display: "flex", alignItems: "end", background: index === 0 ? "linear-gradient(135deg, #087e8b, #173b70)" : index === 1 ? "linear-gradient(135deg, #07545d, #25909b)" : "linear-gradient(135deg, #173b70, #355d9a)", color: "common.white" }}><Stack direction="row" spacing={1} alignItems="center"><Icon name={index === 1 ? "heart" : "activity"} size={25} /><Typography variant="overline" fontWeight={900} sx={{ letterSpacing: ".09em" }}>{item.tag}</Typography></Stack></Box><CardContent sx={{ p: 3, display: "flex", flexDirection: "column", flex: 1 }}><Typography component="h3" variant="h6" sx={{ lineHeight: 1.35 }}>{item.title}</Typography><Typography color="text.secondary" variant="body2" sx={{ mt: 1.25, lineHeight: 1.7 }}>{item.text}</Typography><Button component="a" href={item.href} target="_blank" rel="noreferrer" color="primary" sx={{ mt: "auto", pt: 2, alignSelf: "start" }}>Read article →</Button></CardContent></Card>)}</Box></Container></Box>;
}

export function ClinicOrganization() {
  const serviceUnits = [["Clinical care", "General practice, specialist consultations & urgent care"], ["Diagnostics", "Laboratory, ultrasound & X-ray services"], ["Nursing & patient support", "Triage, treatment support & follow-up"], ["Operations & administration", "Appointments, records, finance & facilities"]];
  return <Box component="section" id="organizational-structure" sx={{ py: { xs: 6, md: 9 }, bgcolor: "#edf7f7" }}><Container><Heading eyebrow="Clinic organizational structure" title="Full Clinic Organizational Chart">A clear patient-care structure helps each team coordinate safe, respectful, and continuous care.</Heading><Paper elevation={0} sx={{ maxWidth: 1080, mx: "auto", p: { xs: 2, sm: 3, md: 4 }, borderRadius: 3, border: "1px solid #cae3e4", bgcolor: "common.white" }}><Box sx={{ maxWidth: 360, mx: "auto" }}><ChartBox label="Clinic Governance & Management" sublabel="Strategic oversight, quality direction & accountable operations" color="#e5f7f6" /></Box><Box aria-hidden="true" sx={{ width: 2, height: 28, mx: "auto", bgcolor: "primary.main" }} /><Box sx={{ maxWidth: 360, mx: "auto" }}><ChartBox label="Medical Director / Clinical Lead" sublabel="Clinical quality, patient safety & care coordination" color="#d9efef" /></Box><Box aria-hidden="true" sx={{ width: "76%", maxWidth: 800, height: 26, mx: "auto", borderTop: "2px solid #087e8b", borderLeft: "2px solid #087e8b", borderRight: "2px solid #087e8b", mt: 3 }} /><Box sx={sectionGrid({ xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" })}>{serviceUnits.map(([label, sublabel]) => <Box key={label}><Box aria-hidden="true" sx={{ width: 2, height: 22, mx: "auto", bgcolor: "primary.main" }} /><ChartBox label={label} sublabel={sublabel} /></Box>)}</Box><Divider sx={{ my: 3 }} /><Typography variant="body2" color="text.secondary" align="center">This patient-care operating chart is a website overview. Confirm formal job titles and reporting relationships before publishing it as an official organisational document.</Typography></Paper></Container></Box>;
}
