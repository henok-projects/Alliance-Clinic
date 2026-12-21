import Link from "next/link";
import { Box, Button, Card, CardContent, Container, Stack, Typography } from "@mui/material";
import PageLayout from "@/components/page-layout";
import PageHero from "@/components/page-hero";
import Icon from "@/components/icons";
import { services } from "@/components/service-data";

export const metadata = {
  title: "Care Units",
  description: "Explore Alliance Specialty Clinic care units, consultations, diagnostics, and patient support in Addis Ababa.",
};

export default function DepartmentsPage() {
  return (
    <PageLayout>
      <PageHero title="Alliance Care Units" subtitle="Explore coordinated clinical care, diagnostic support, and patient services in one convenient location">
        <Link className="button button-lg button-white" href="/contact#appointment-section">Request an Appointment</Link>
      </PageHero>
      <main id="main-content" className="page-content">
        <Box component="section" sx={{ py: { xs: 7, md: 10 }, bgcolor: "#f7f8fc" }}>
          <Container>
            <Box sx={{ maxWidth: 800, mx: "auto", textAlign: "center", mb: { xs: 4, md: 5 } }}>
              <Typography component="span" variant="overline" color="secondary.main">Coordinated care</Typography>
              <Typography component="h2" variant="h2" sx={{ mt: .5, fontSize: { xs: "2.25rem", md: "3.35rem" } }}>Care areas designed around your next step</Typography>
              <Typography color="text.secondary" sx={{ mt: 1.75, fontSize: { xs: "1rem", md: "1.1rem" }, lineHeight: 1.75 }}>Each care unit connects consultation, diagnostics, treatment support, and follow-up guidance. Explore the services that may be relevant, then contact Alliance to confirm the right pathway for your needs.</Typography>
            </Box>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: { xs: 2, md: 2.5 } }}>
              {services.map((service, index) => (
                <Card component="article" key={service.id} elevation={0} sx={{ height: "100%", border: "1px solid #dfe5f1", transition: "transform .2s ease, box-shadow .2s ease", "&:hover": { transform: "translateY(-5px)", boxShadow: "0 20px 40px rgba(11,29,82,.13)" } }}>
                  <CardContent sx={{ height: "100%", p: 3, display: "flex", flexDirection: "column" }}>
                    <Typography aria-hidden="true" color="secondary.main" fontWeight={900} sx={{ fontSize: "1.05rem", letterSpacing: ".08em" }}>{String(index + 1).padStart(2, "0")}</Typography>
                    <Box sx={{ color: "primary.main", display: "flex", mt: 2 }}><Icon name={service.icon} size={36} /></Box>
                    <Typography component="h3" variant="h6" sx={{ mt: 2 }}>{service.title}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.75 }}>{service.shortDescription}</Typography>
                    <Button component={Link} href={`/services#${service.id}`} color="primary" sx={{ px: 0, mt: "auto", pt: 2.5, alignSelf: "start" }}>Explore this care unit</Button>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Container>
        </Box>
        <Container component="section" sx={{ py: { xs: 7, md: 10 } }}>
          <Card elevation={0} sx={{ p: { xs: 3, md: 5 }, border: "1px solid #dfe5f1", background: "linear-gradient(125deg, #0b1d52, #183b84)", color: "common.white" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }} justifyContent="space-between">
              <Box sx={{ maxWidth: 680 }}><Typography component="h2" variant="h3">Not sure which care unit is right for you?</Typography><Typography sx={{ mt: 1.25, color: "rgba(255,255,255,.86)", lineHeight: 1.75 }}>Tell the clinic what you need help with. Alliance can guide you toward the appropriate consultation, diagnostic support, or referral pathway.</Typography></Box>
              <Button component={Link} href="/contact" variant="contained" color="secondary" size="large" sx={{ flexShrink: 0 }}>Contact Alliance</Button>
            </Stack>
          </Card>
        </Container>
      </main>
    </PageLayout>
  );
}
