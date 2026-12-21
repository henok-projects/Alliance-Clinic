"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import Icon from "./icons";
import { services } from "./service-data";
import { CareExplorer, ClinicNews, ClinicOrganization, PatientFeedback } from "./home-extensions";
import MotionReveal from "./motion-reveal";
import AnimatedMetric from "./animated-metric";
import { ClinicFaq, VisitPlanner } from "./clinic-visit-tools";

const quickFacts = [
  ["users", "Comprehensive care", "General and specialist consultations"],
  ["scope", "On-site diagnostics", "Laboratory, ultrasound, and X-ray"],
  ["target", "Clear communication", "Care in Amharic and English"],
  ["clock", "Convenient hours", "Monday to Saturday service"],
];

const reasons = [
  ["award", "Experienced team", "Qualified professionals across consultations, diagnostics, and patient support."],
  ["scope", "Modern diagnostics", "Laboratory testing, ultrasound, and X-ray services in one location."],
  ["users", "Family-friendly care", "Support for children, adults, and families at every stage of care."],
  ["heart", "Chronic care support", "Ongoing diabetes and hypertension assessment, treatment, and follow-up."],
  ["check", "Clear communication", "Amharic and English communication with practical next-step guidance."],
  ["home", "Flexible support", "Home medical care and follow-up options for patients who need them."],
];

const careSteps = [
  ["01", "Book or walk in", "Choose a convenient appointment time or visit during clinic hours."],
  ["02", "Meet your care team", "Discuss your needs with a clinician and receive a thoughtful assessment."],
  ["03", "Get the right diagnostics", "Access laboratory or imaging services when they support your care plan."],
  ["04", "Leave with a clear plan", "Understand your next steps, treatment guidance, and follow-up support."],
];

const impactStats = [
  { value: 30, suffix: "+", title: "Integrated Care Services", text: "Consultations, diagnostics, wellness, and continuing care" },
  { display: "Lab + Imaging", title: "On-site Diagnostics", text: "Laboratory, ultrasound, and X-ray support in one location" },
  { value: 24, suffix: "/7", title: "Appointment Requests", text: "Send a preferred appointment request at any time" },
  { value: 7, title: "Coordinated Care Team", text: "A connected team to guide your next health step" },
];

const grid = (columns) => ({ display: "grid", gridTemplateColumns: columns, gap: { xs: 2, md: 2.5 } });

function SectionTitle({ eyebrow, title, highlight, children, align = "center", light = false }) {
  return <Box sx={{ maxWidth: 720, mx: align === "center" ? "auto" : 0, mb: 5, textAlign: align }}>
    {eyebrow && <Chip label={eyebrow} size="small" color={light ? "secondary" : "primary"} sx={{ mb: 1.5, fontWeight: 800 }} />}
    <Typography component="h2" variant="h2" sx={{ fontSize: { xs: "2rem", md: "2.75rem" }, lineHeight: 1.08, color: light ? "common.white" : "text.primary" }}>
      {title} {highlight && <Box component="span" sx={{ color: light ? "#f1c4cb" : "primary.main" }}>{highlight}</Box>}
    </Typography>
    {children && <Typography sx={{ mt: 2, fontSize: "1.05rem", lineHeight: 1.75, color: light ? "rgba(255,255,255,.82)" : "text.secondary" }}>{children}</Typography>}
  </Box>;
}

function IconAvatar({ name, dark = false }) {
  return <Avatar sx={{ width: 48, height: 48, bgcolor: dark ? "rgba(255,255,255,.16)" : "primary.light", color: dark ? "common.white" : "primary.main" }}><Icon name={name} size={25} /></Avatar>;
}

export default function MaterialHome() {
  return <main id="main-content">
    <Box component="section" className="alliance-material-hero" sx={{ position: "relative", overflow: "hidden", bgcolor: "#071d35", color: "common.white", minHeight: { xs: 560, md: 650 }, display: "flex", alignItems: "center" }}>
      <Box className="hero-image-motion" sx={{ position: "absolute", inset: 0, opacity: 0.42 }}><Image src="/alliance/clinic-3.jpg" alt="Clinician providing an ultrasound examination" fill priority sizes="100vw" style={{ objectFit: "cover", objectPosition: "center" }} /></Box>
      <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(7,29,53,.96) 0%, rgba(7,29,53,.82) 47%, rgba(7,29,53,.31) 100%)" }} />
      <Container sx={{ position: "relative", py: { xs: 9, md: 14 } }}>
        <Box className="hero-content-motion" sx={{ maxWidth: 730 }}>
          <Chip label="Alliance Internal Medicine Specialty Clinic" sx={{ mb: 2.5, color: "common.white", bgcolor: "rgba(255,255,255,.14)", fontWeight: 800, border: "1px solid rgba(255,255,255,.25)" }} />
          <Typography component="h1" variant="h1" sx={{ fontSize: { xs: "3rem", sm: "4.25rem", md: "5.15rem" }, lineHeight: 0.97, maxWidth: 680 }}>Your Health.<br /><Box component="span" sx={{ color: "#76d7d8" }}>Our Commitment.</Box></Typography>
          <Typography sx={{ maxWidth: 620, mt: 3, fontSize: { xs: "1.05rem", md: "1.2rem" }, lineHeight: 1.8, color: "rgba(255,255,255,.87)" }}>Compassionate, patient-centered healthcare for individuals and families in Addis Ababa—bringing consultations, diagnostics, and ongoing care together in one place.</Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 4 }}>
            <Button component={Link} href="/services" variant="contained" color="secondary" size="large">Explore Services</Button>
            <Button component={Link} href="/contact#appointment-section" variant="outlined" size="large" sx={{ color: "common.white", borderColor: "rgba(255,255,255,.6)", "&:hover": { borderColor: "common.white", bgcolor: "rgba(255,255,255,.08)" } }}>Book an Appointment</Button>
          </Stack>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 1, sm: 3 }} sx={{ mt: 5, color: "rgba(255,255,255,.9)", fontSize: ".9rem", fontWeight: 700 }}>
            <Stack direction="row" spacing={1} alignItems="center"><Icon name="stethoscope" size={18} /> <span>Specialist consultations</span></Stack>
            <Stack direction="row" spacing={1} alignItems="center"><Icon name="scope" size={18} /> <span>On-site diagnostics</span></Stack>
            <Stack direction="row" spacing={1} alignItems="center"><Icon name="users" size={18} /> <span>Amharic &amp; English</span></Stack>
          </Stack>
        </Box>
      </Container>
    </Box>

    <Container sx={{ position: "relative", mt: { xs: -3, md: -5 }, zIndex: 2 }}>
      <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid", borderColor: "rgba(8,126,139,.14)", boxShadow: "0 18px 45px rgba(19,35,60,.13)", overflow: "hidden" }}>
        <Box sx={grid({ xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" })}>{quickFacts.map(([icon, title, text], index) => <Box key={title} sx={{ p: 3, display: "flex", gap: 1.5, borderRight: { lg: index < 3 ? "1px solid #e4ebf0" : 0 }, borderBottom: { xs: index < 3 ? "1px solid #e4ebf0" : 0, sm: index < 2 ? "1px solid #e4ebf0" : 0, lg: 0 } }}><IconAvatar name={icon} /><Box><Typography component="h2" variant="h6" sx={{ fontSize: "1rem" }}>{title}</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: .5, lineHeight: 1.5 }}>{text}</Typography></Box></Box>)}</Box>
        <Box sx={{ px: { xs: 3, md: 4 }, py: 1.6, bgcolor: "#f3fbfb", display: "flex", flexWrap: "wrap", gap: 1.25, justifyContent: "space-between", alignItems: "center" }}><Stack direction="row" spacing={1} alignItems="center" color="primary.dark"><Icon name="pin" size={18} /><Typography variant="body2" fontWeight={700}>Ayat 49, in front of Hosea Real State, Addis Ababa</Typography></Stack><Button component={Link} href="/contact#appointment-section" color="primary" size="small">Book an appointment →</Button></Box>
      </Paper>
    </Container>

    <Container component="section" sx={{ py: { xs: 8, md: 13 } }}>
      <Box sx={grid({ xs: "1fr", md: "1fr 1fr" })}>
        <Box sx={{ position: "relative", minHeight: { xs: 350, md: 510 }, order: { xs: 2, md: 1 } }}><Box sx={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 3 }}><Image src="/alliance/clinic-1.jpg" alt="Alliance clinic team with ultrasound equipment" fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover" }} /></Box><Paper sx={{ position: "absolute", right: { xs: 16, md: -18 }, bottom: 22, py: 1.5, px: 2.1, borderRadius: 2 }}><Stack direction="row" spacing={1.2} alignItems="center"><IconAvatar name="heart" /><Box><Typography fontWeight={800}>Patient-first care</Typography><Typography variant="body2" color="text.secondary">Designed around your needs</Typography></Box></Stack></Paper></Box>
        <Box sx={{ alignSelf: "center", py: { xs: 3, md: 0 }, order: { xs: 1, md: 2 } }}><SectionTitle eyebrow="About Alliance" title="Care that listens, guides, and" highlight="stays with you" align="left">Alliance Internal Medicine Specialty Clinic brings general practice, specialist care, and advanced diagnostics under one roof so patients and families can access coordinated care with confidence.</SectionTitle><Typography color="text.secondary" sx={{ lineHeight: 1.8, mb: 3 }}>Our multidisciplinary team is committed to clear communication, respectful care, and practical next steps—whether you visit us for a routine check-up, a health concern, or ongoing follow-up.</Typography><Box sx={grid({ xs: "1fr 1fr", sm: "repeat(4, 1fr)", md: "1fr 1fr" })}>{["Expert medical team", "Modern diagnostics", "Multilingual care", "Family-friendly service"].map((item) => <Stack key={item} direction="row" spacing={.7} alignItems="start"><Box sx={{ color: "primary.main", mt: .25 }}><Icon name="check" size={17} /></Box><Typography variant="body2" fontWeight={700}>{item}</Typography></Stack>)}</Box><Button component={Link} href="/about" variant="contained" sx={{ mt: 4 }}>Learn About Our Clinic</Button></Box>
      </Box>
    </Container>

    <Box component="section" sx={{ bgcolor: "#f1f7f8", py: { xs: 8, md: 12 } }}><Container><SectionTitle title="Specialized" highlight="Medical Care">From preventive check-ups to specialist consultations and diagnostics, our services are designed to support your health at every stage.</SectionTitle><Box sx={grid({ xs: "1fr", sm: "1fr 1fr", lg: "repeat(3, 1fr)" })}>{services.slice(0, 6).map((service) => <Card component="article" key={service.id} sx={{ height: "100%", transition: "transform .2s ease, box-shadow .2s ease", "&:hover": { transform: "translateY(-5px)", boxShadow: "0 20px 42px rgba(19,35,60,.16)" } }}><CardActionArea component={Link} href={`/services#${service.id}`} sx={{ height: "100%", display: "flex", alignItems: "stretch", flexDirection: "column" }}><CardMedia component="img" height="190" image={service.image} alt="" /><CardContent sx={{ p: 3, width: "100%", flex: 1 }}><IconAvatar name={service.icon} /><Typography component="h3" variant="h6" sx={{ mt: 2, mb: 1 }}>{service.title}</Typography><Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>{service.shortDescription || service.description}</Typography><Typography variant="body2" color="primary.main" fontWeight={800} sx={{ mt: 2 }}>Explore service →</Typography></CardContent></CardActionArea></Card>)}</Box><Box textAlign="center" sx={{ mt: 5 }}><Button component={Link} href="/services" variant="contained" size="large">View All Services</Button></Box></Container></Box>

    <MotionReveal><CareExplorer /></MotionReveal>

    <MotionReveal><Box component="section" className="why-choose-section" sx={{ py: { xs: 6, md: 9 }, bgcolor: "#f3f8f9" }}><Container><SectionTitle eyebrow="Alliance patient care" title="Why Choose" highlight="Us?">A trusted clinic experience built around clinical coordination, clear communication, and respectful support at every step.</SectionTitle><Box sx={grid({ xs: "1fr", sm: "1fr 1fr", lg: "repeat(3, 1fr)" })}>{reasons.map(([icon, title, text], index) => <Paper component="article" elevation={0} className="why-choose-card" key={title} sx={{ position: "relative", overflow: "hidden", p: 3.25, border: "1px solid #dce8ec", height: "100%" }}><Typography className="why-choose-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</Typography><IconAvatar name={icon} /><Typography component="h3" variant="h6" sx={{ mt: 2 }}>{title}</Typography><Typography color="text.secondary" variant="body2" sx={{ mt: 1, pr: 1.5, lineHeight: 1.75 }}>{text}</Typography><Box className="why-choose-line" aria-hidden="true" /></Paper>)}</Box></Container></Box></MotionReveal>

    <Box component="section" aria-labelledby="impact-heading" className="impact-section" sx={{ position: "relative", overflow: "hidden", py: { xs: 8, md: 12 }, color: "common.white", background: "linear-gradient(112deg, #005d45 0%, #0b5b62 48%, #173b70 100%)" }}>
      <Box aria-hidden="true" sx={{ position: "absolute", width: 540, height: 540, borderRadius: "50%", top: -270, left: "23%", background: "radial-gradient(circle, rgba(111,230,190,.2), transparent 68%)" }} />
      <Box aria-hidden="true" sx={{ position: "absolute", width: 430, height: 430, borderRadius: "50%", right: -90, bottom: -230, background: "radial-gradient(circle, rgba(108,156,255,.22), transparent 68%)" }} />
      <Container sx={{ position: "relative" }}>
        <Box sx={{ maxWidth: 900, mx: "auto", textAlign: "center", mb: { xs: 4, md: 6 } }}>
          <Typography id="impact-heading" component="h2" variant="h2" sx={{ color: "common.white", fontSize: { xs: "2.7rem", md: "4rem" }, lineHeight: 1.06 }}>Our Care &amp; Commitment</Typography>
          <Typography sx={{ mt: 2.25, mx: "auto", maxWidth: 850, fontSize: { xs: "1.08rem", md: "1.45rem" }, lineHeight: 1.65, color: "rgba(255,255,255,.9)" }}>Alliance brings respectful clinical care, modern diagnostic support, and clear guidance together for individuals and families in Addis Ababa.</Typography>
        </Box>
        <Box sx={grid({ xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" })}>{impactStats.map((stat) => <Paper component="article" elevation={0} key={stat.title} sx={{ minHeight: { xs: 230, md: 285 }, px: { xs: 2.5, md: 3.25 }, py: 3.5, textAlign: "center", color: "common.white", display: "flex", flexDirection: "column", justifyContent: "center", bgcolor: "rgba(255,255,255,.15)", border: "1px solid rgba(255,255,255,.22)", backdropFilter: "blur(10px)", boxShadow: "inset 0 1px rgba(255,255,255,.08)" }}><Typography component="p" sx={{ fontSize: stat.display ? { xs: "2.25rem", md: "3.35rem" } : { xs: "4.75rem", md: "5.8rem" }, fontWeight: 900, lineHeight: 1, letterSpacing: stat.display ? "-.045em" : "-.07em", color: "common.white", textShadow: "0 0 18px rgba(255,255,255,.3)" }}><AnimatedMetric value={stat.value} suffix={stat.suffix} display={stat.display} /></Typography><Typography component="h3" sx={{ mt: 2.3, fontSize: { xs: "1.25rem", md: "1.45rem" }, lineHeight: 1.28, fontWeight: 800 }}>{stat.title}</Typography><Typography sx={{ mt: 1, fontSize: { xs: ".92rem", md: "1rem" }, lineHeight: 1.55, color: "rgba(255,255,255,.86)" }}>{stat.text}</Typography></Paper>)}</Box>
      </Container>
    </Box>

    <MotionReveal><PatientFeedback /></MotionReveal>

    <MotionReveal><VisitPlanner /></MotionReveal>

    <MotionReveal><Box component="section" className="clinic-journey-panel" sx={{ position: "relative", overflow: "hidden", py: { xs: 7, md: 10 }, bgcolor: "#0b1d52" }}><Container sx={{ position: "relative" }}><SectionTitle light eyebrow="Your visit, made simple" title="How care moves" highlight="forward">A clear path from your first question to the next step in your care.</SectionTitle><Box sx={grid({ xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" })}>{careSteps.map(([number, title, text]) => <Paper component="article" elevation={0} className="clinic-journey-step" key={number} sx={{ p: 3, color: "common.white", bgcolor: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)", backdropFilter: "blur(8px)" }}><Typography component="p" fontWeight={900} sx={{ color: "#f1c4cb", fontSize: "2.4rem", letterSpacing: "-.06em", lineHeight: 1 }}>{number}</Typography><Typography component="h3" variant="h6" sx={{ mt: 2, color: "common.white" }}>{title}</Typography><Typography variant="body2" sx={{ mt: 1, lineHeight: 1.7, color: "rgba(255,255,255,.78)" }}>{text}</Typography></Paper>)}</Box></Container></Box></MotionReveal>

    <MotionReveal><ClinicOrganization /></MotionReveal>
    <MotionReveal><ClinicNews /></MotionReveal>
    <MotionReveal><ClinicFaq /></MotionReveal>

    <MotionReveal><Container component="section" sx={{ py: { xs: 8, md: 12 } }}><Paper className="alliance-cta-motion" sx={{ overflow: "hidden", bgcolor: "#087e8b", color: "common.white", borderRadius: 3, p: { xs: 3.5, md: 6 }, backgroundImage: "linear-gradient(125deg, #087e8b, #07545d)" }}><Box sx={grid({ xs: "1fr", md: "1.25fr .75fr" })}><Box><Typography component="h2" variant="h2" sx={{ fontSize: { xs: "2.2rem", md: "3.1rem" }, lineHeight: 1.1 }}>Expert care starts with one conversation.</Typography><Typography sx={{ mt: 2, maxWidth: 620, lineHeight: 1.75, color: "rgba(255,255,255,.88)" }}>Whether you need a check-up, specialist consultation, diagnostics, or continuing care, our team is ready to help you take the next step.</Typography><Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 3.5 }}><Button component={Link} href="/contact#appointment-section" variant="contained" color="secondary">Book an Appointment</Button><Button component={Link} href="/contact" variant="outlined" sx={{ color: "common.white", borderColor: "rgba(255,255,255,.6)" }}>Contact Us</Button></Stack></Box><Box sx={{ borderLeft: { md: "1px solid rgba(255,255,255,.25)" }, pl: { md: 4 }, pt: { xs: 3, md: 0 } }}><Typography variant="overline" fontWeight={800}>Visit Alliance</Typography><Divider sx={{ my: 1.5, borderColor: "rgba(255,255,255,.25)" }} /><Typography fontWeight={800}>Ayat 49</Typography><Typography variant="body2" sx={{ color: "rgba(255,255,255,.82)", lineHeight: 1.6 }}>In front of Hosea Real State, Addis Ababa</Typography><Typography fontWeight={800} sx={{ mt: 2.25 }}>+251 966 121 020</Typography><Typography variant="body2" sx={{ color: "rgba(255,255,255,.82)" }}>Monday–Friday: 8:00 AM–6:00 PM<br />Saturday: 8:00 AM–4:00 PM</Typography></Box></Box></Paper></Container></MotionReveal>
  </main>;
}
