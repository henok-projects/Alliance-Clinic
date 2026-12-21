"use client";

import Link from "next/link";
import { Box, Button, Chip, Container, Paper, Typography } from "@mui/material";
import Icon from "./icons";

const facilities = [
  ["users", "Private consultation rooms", "A welcoming setting designed for respectful conversations and patient comfort."],
  ["scope", "Diagnostic imaging", "Ultrasound and X-ray services to support clinical assessment and timely decisions."],
  ["flask", "Comprehensive laboratory", "Laboratory testing that supports screening, diagnosis, and follow-up care."],
  ["shield", "Procedure support", "Clean, carefully prepared spaces for appropriate minor procedures and treatments."],
  ["activity", "Urgent care readiness", "Assessment and treatment support for urgent health concerns during clinic hours."],
  ["heart", "Comfortable patient experience", "A family-friendly visit experience that values dignity, clarity, and convenience."],
];

const commitments = [
  ["01", "Prevention & education", "We encourage preventive check-ups and practical health education that can help patients act early."],
  ["02", "Coordinated care", "Clinical teams and diagnostic services work together to reduce unnecessary delays and improve continuity."],
  ["03", "Community health", "We aim to support a healthier Addis Ababa through accessible, respectful, patient-centered healthcare."],
];

export default function AboutClinicExtensions() {
  return <>
    <Box component="section" sx={{ py: { xs: 6, md: 9 }, bgcolor: "#f0f8f8" }}><Container><Box sx={{ maxWidth: 760, mx: "auto", textAlign: "center", mb: 5 }}><Chip label="Our facility" color="primary" size="small" sx={{ mb: 1.5, fontWeight: 800 }} /><Typography component="h2" variant="h2" sx={{ fontSize: { xs: "2.2rem", md: "3rem" } }}>Care in one connected place</Typography><Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.75, fontSize: "1.05rem" }}>Our clinical setting brings consultations, diagnostics, procedures, and patient support together to make care more straightforward for individuals and families.</Typography></Box><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(3, 1fr)" }, gap: 2.25 }}>{facilities.map(([icon, title, text]) => <Paper component="article" elevation={0} key={title} sx={{ p: 3, border: "1px solid #dbe9e9", height: "100%", transition: "transform .2s ease", "&:hover": { transform: "translateY(-4px)" } }}><Box sx={{ color: "primary.main" }}><Icon name={icon} size={30} /></Box><Typography component="h3" variant="h6" sx={{ mt: 1.7 }}>{title}</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>{text}</Typography></Paper>)}</Box></Container></Box>
    <Box component="section" sx={{ py: { xs: 6, md: 9 } }}><Container><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, alignItems: "center", gap: { xs: 3, md: 6 } }}><Box><Chip label="Coordinated care" color="primary" size="small" sx={{ mb: 1.5, fontWeight: 800 }} /><Typography component="h2" variant="h2" sx={{ fontSize: { xs: "2.2rem", md: "3rem" }, lineHeight: 1.1 }}>Clear roles. Better patient support.</Typography><Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.8 }}>Good healthcare depends on more than one consultation. Our care structure brings clinical, diagnostic, nursing, patient-support, and operational functions into a connected experience.</Typography><Button component={Link} href="/#organizational-structure" variant="contained" sx={{ mt: 3 }}>View Clinic Structure</Button></Box><Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, borderRadius: 3, bgcolor: "#123957", color: "common.white" }}><Typography variant="overline" sx={{ color: "#8ee5e1", fontWeight: 900, letterSpacing: ".1em" }}>Alliance care model</Typography><Typography component="h3" variant="h4" sx={{ mt: 1, color: "common.white", fontFamily: "var(--font-display)" }}>One team, one clearer care journey.</Typography><Box sx={{ mt: 3, display: "grid", gap: 1.5 }}>{["Clinical assessment and consultation", "Diagnostic support when it is needed", "Clear explanation and care guidance", "Appropriate follow-up and referral coordination"].map((item) => <Box key={item} sx={{ display: "flex", gap: 1.25, alignItems: "center" }}><Box sx={{ color: "#8ee5e1", display: "flex" }}><Icon name="check" size={20} /></Box><Typography fontWeight={700}>{item}</Typography></Box>)}</Box></Paper></Box></Container></Box>
    <Box component="section" sx={{ py: { xs: 6, md: 9 }, bgcolor: "#edf7f7" }}><Container><Box sx={{ maxWidth: 760, mx: "auto", textAlign: "center", mb: 5 }}><Chip label="Community commitment" color="primary" size="small" sx={{ mb: 1.5, fontWeight: 800 }} /><Typography component="h2" variant="h2" sx={{ fontSize: { xs: "2.2rem", md: "3rem" } }}>Healthcare beyond the consultation</Typography></Box><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2.25 }}>{commitments.map(([number, title, text]) => <Paper component="article" elevation={0} key={number} sx={{ p: 3.25, borderTop: "4px solid #e6a93d", height: "100%" }}><Typography color="primary.main" fontWeight={900} sx={{ fontSize: "1rem", letterSpacing: ".12em" }}>{number}</Typography><Typography component="h3" variant="h6" sx={{ mt: 1.5 }}>{title}</Typography><Typography color="text.secondary" variant="body2" sx={{ mt: 1, lineHeight: 1.75 }}>{text}</Typography></Paper>)}</Box></Container></Box>
  </>;
}
