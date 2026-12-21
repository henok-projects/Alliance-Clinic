"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Chip, Container, Paper, Stack, TextField, Typography } from "@mui/material";
import Icon from "./icons";

const visitSteps = [
  ["01", "Request your visit", "Send a preferred date, time, and service request. The team will confirm availability before anything is booked.", "Request appointment", "/contact#appointment-section"],
  ["02", "Prepare for your consultation", "Bring any relevant test results, medication information, referral notes, and questions you want to discuss.", "Explore services", "/services"],
  ["03", "Find Alliance", "Visit Ayat 49, in front of Hosea Real State, Addis Ababa. Contact the clinic if you need directions before travelling.", "View location", "/contact"],
  ["04", "Understand the next step", "After your consultation or test, ask your clinician about care instructions, follow-up, and any referral that may be appropriate.", "Contact Alliance", "/contact"],
];

const questions = [
  ["What are Alliance's working hours?", "The clinic lists Monday to Friday, 8:00 AM to 6:00 PM, and Saturday, 8:00 AM to 4:00 PM. Contact Alliance before travelling in case clinic availability changes."],
  ["Do I need an appointment?", "Appointments are recommended because they help the team prepare for your visit. You can send an appointment request online and the clinic will confirm availability."],
  ["Can I get laboratory or imaging services at the clinic?", "Alliance lists laboratory services, ultrasound, and X-ray among its diagnostic support services. Your clinician can advise which test is appropriate for your care."],
  ["Can I ask about medical records or results?", "Please contact the clinic directly with your request. The team can explain the appropriate collection or follow-up process for your visit."],
  ["Is this website for emergencies?", "No. Do not wait for a website reply in a life-threatening emergency. Contact local emergency services or go to the nearest emergency department immediately."],
  ["Can Alliance support Amharic and English communication?", "The website is designed to help patients communicate in Amharic and English. Tell the team if language support would make your visit easier."],
];

function SectionHeading({ eyebrow, title, children }) {
  return (
    <Box sx={{ maxWidth: 760, mx: "auto", textAlign: "center", mb: { xs: 4, md: 5 } }}>
      <Chip label={eyebrow} size="small" color="primary" sx={{ mb: 1.5, fontWeight: 800 }} />
      <Typography component="h2" variant="h2" sx={{ fontSize: { xs: "2.25rem", md: "3.25rem" } }}>{title}</Typography>
      <Typography color="text.secondary" sx={{ mt: 1.75, fontSize: { xs: "1rem", md: "1.1rem" }, lineHeight: 1.75 }}>{children}</Typography>
    </Box>
  );
}

export function VisitPlanner() {
  return (
    <Box component="section" sx={{ py: { xs: 7, md: 10 }, bgcolor: "#f7f8fc" }}>
      <Container>
        <SectionHeading eyebrow="Plan your visit" title="Care begins before you arrive">A clear, patient-focused route from your first question to your follow-up plan.</SectionHeading>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: { xs: 2, md: 2.5 } }}>
          {visitSteps.map(([number, title, text, action, href]) => (
            <Paper component="article" elevation={0} key={number} sx={{ position: "relative", overflow: "hidden", minHeight: 260, p: 3, display: "flex", flexDirection: "column", border: "1px solid #dfe5f1", bgcolor: "common.white", transition: "transform .2s ease, box-shadow .2s ease", "&:hover": { transform: "translateY(-5px)", boxShadow: "0 18px 35px rgba(11,29,82,.13)" } }}>
              <Typography aria-hidden="true" sx={{ color: "secondary.main", fontSize: "2.5rem", fontWeight: 900, lineHeight: 1, letterSpacing: "-.06em" }}>{number}</Typography>
              <Typography component="h3" variant="h6" sx={{ mt: 2 }}>{title}</Typography>
              <Typography color="text.secondary" variant="body2" sx={{ mt: 1, lineHeight: 1.7 }}>{text}</Typography>
              <Button component={Link} href={href} color="primary" sx={{ mt: "auto", px: 0, alignSelf: "start" }}>{action}</Button>
            </Paper>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export function ClinicFaq() {
  const [search, setSearch] = useState("");
  const normalizedSearch = search.trim().toLowerCase();
  const filteredQuestions = useMemo(
    () => questions.filter(([question, answer]) => `${question} ${answer}`.toLowerCase().includes(normalizedSearch)),
    [normalizedSearch],
  );

  return (
    <Box component="section" aria-labelledby="clinic-faq-title" sx={{ py: { xs: 7, md: 10 } }}>
      <Container>
        <SectionHeading eyebrow="Patient information" title="Frequently asked questions">Helpful answers for planning a visit to Alliance. If you need advice for your personal situation, contact the clinic directly.</SectionHeading>
        <Box sx={{ maxWidth: 900, mx: "auto" }}>
          <TextField value={search} onChange={(event) => setSearch(event.target.value)} fullWidth label="Search questions" placeholder="Try: appointment, hours, results" inputProps={{ "aria-describedby": "faq-search-help" }} sx={{ mb: 2.25, "& .MuiOutlinedInput-root": { bgcolor: "#fff" } }} />
          <Typography id="faq-search-help" variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>Showing {filteredQuestions.length} {filteredQuestions.length === 1 ? "answer" : "answers"}.</Typography>
          <Stack spacing={1.25}>
            {filteredQuestions.map(([question, answer], index) => (
              <Accordion key={question} disableGutters elevation={0} sx={{ border: "1px solid #dfe5f1", borderRadius: "12px !important", overflow: "hidden", "&::before": { display: "none" } }}>
                <AccordionSummary expandIcon={<Icon name="chevron-down" size={20} />} aria-controls={`faq-${index}`} id={`faq-summary-${index}`} sx={{ px: { xs: 2, sm: 2.5 }, minHeight: 66, "& .MuiAccordionSummary-content": { my: 1.5 } }}>
                  <Typography component="h3" fontWeight={800}>{question}</Typography>
                </AccordionSummary>
                <AccordionDetails id={`faq-${index}`} sx={{ px: { xs: 2, sm: 2.5 }, pt: 0, pb: 2.5 }}>
                  <Typography color="text.secondary" sx={{ lineHeight: 1.75 }}>{answer}</Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Stack>
          {!filteredQuestions.length && <Paper elevation={0} sx={{ p: 3, textAlign: "center", border: "1px solid #dfe5f1", bgcolor: "#f7f8fc" }}><Typography fontWeight={800}>No matching question yet.</Typography><Typography color="text.secondary" variant="body2" sx={{ mt: .75 }}>Please contact Alliance for help with your question.</Typography></Paper>}
          <Box textAlign="center" sx={{ mt: 3.5 }}><Button component={Link} href="/contact" variant="outlined">Ask the clinic directly</Button></Box>
        </Box>
      </Container>
    </Box>
  );
}
