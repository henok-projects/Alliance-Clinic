import Link from "next/link";
import { Box, Button, Card, CardContent, Container, Stack, Typography } from "@mui/material";
import PageLayout from "@/components/page-layout";
import PageHero from "@/components/page-hero";
import Icon from "@/components/icons";

export const metadata = {
  title: "Our Care Team",
  description: "Learn how Alliance Specialty Clinic's care team coordinates consultations, diagnostics, support, and follow-up.",
};

const teams = [
  ["stethoscope", "Medical consultations", "Clinical assessment, general practice, specialist consultation support, and clear guidance on the next step in care."],
  ["scope", "Diagnostic support", "Laboratory, ultrasound, and X-ray services that support timely assessment and coordinated clinical decisions."],
  ["heart", "Nursing & patient support", "Respectful treatment support, patient communication, and practical guidance for individuals and families."],
  ["users", "Appointments & follow-up", "Booking support, care coordination, referral follow-up, and information to help patients plan their visit."],
];

export default function DoctorsPage() {
  return (
    <PageLayout>
      <PageHero title="Our Care Team" subtitle="A coordinated clinic experience built around respectful communication, clinical support, and practical next steps">
        <Link className="button button-lg button-white" href="/contact#appointment-section">Request an Appointment</Link>
      </PageHero>
      <main id="main-content" className="page-content">
        <Container component="section" sx={{ py: { xs: 7, md: 10 } }}>
          <Box sx={{ maxWidth: 790, mx: "auto", textAlign: "center", mb: { xs: 4, md: 5 } }}>
            <Typography component="span" variant="overline" color="secondary.main">Alliance care professionals</Typography>
            <Typography component="h2" variant="h2" sx={{ mt: .5, fontSize: { xs: "2.25rem", md: "3.35rem" } }}>Care works best when the right people work together</Typography>
            <Typography color="text.secondary" sx={{ mt: 1.75, fontSize: { xs: "1rem", md: "1.1rem" }, lineHeight: 1.75 }}>Alliance brings clinical consultation, diagnostic services, nursing support, and patient coordination together so each visit can move forward with clarity.</Typography>
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: { xs: 2, md: 2.5 } }}>
            {teams.map(([icon, title, text], index) => <Card component="article" key={title} elevation={0} sx={{ height: "100%", overflow: "hidden", border: "1px solid #dfe5f1" }}><Box sx={{ height: 10, bgcolor: index % 2 ? "secondary.main" : "primary.main" }} /><CardContent sx={{ p: 3 }}><Box sx={{ color: "primary.main", display: "flex" }}><Icon name={icon} size={38} /></Box><Typography component="h3" variant="h6" sx={{ mt: 2 }}>{title}</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.75 }}>{text}</Typography></CardContent></Card>)}
          </Box>
        </Container>
        <Box component="section" sx={{ py: { xs: 6, md: 8 }, bgcolor: "#f7f8fc" }}><Container><Card elevation={0} sx={{ maxWidth: 900, mx: "auto", p: { xs: 3, md: 4 }, border: "1px solid #dfe5f1", textAlign: "center" }}><Typography component="h2" variant="h4">Individual clinician profiles</Typography><Typography color="text.secondary" sx={{ mt: 1.25, lineHeight: 1.75 }}>Named clinician profiles will be published when Alliance provides each professional's approved name, role, credential information, biography, and photograph. This keeps the website accurate and respectful of professional privacy.</Typography><Button component={Link} href="/contact" variant="outlined" sx={{ mt: 2.5 }}>Contact the clinic</Button></Card></Container></Box>
      </main>
    </PageLayout>
  );
}
