"use client";

import { useEffect, useRef, useState } from "react";
import { Box, Chip, Container, Paper, Typography } from "@mui/material";
import Icon from "./icons";

const services = [
  "የአዋቂዎች እና ህጻናት ሙሉ ምርመራ እና ህክምና",
  "የነፍሰጡር ምርመራ እና ክትትል",
  "የድንገተኛ ህክምና",
  "የተመላላሽ ህክምና",
  "የወንድ ልጅ ግርዛት",
  "የስኳር ምርመራ፣ ህክምና እና ክትትል",
  "የኤች አይቪ እና ቲቢ ምርመራ እና ህክምና",
  "የደም ግፊት ምርመራ፣ ህክምና እና ክትትል",
  "የቤተሰብ ምጣኔ አገልግሎት",
  "ቀላል ቀዶ ህክምና",
  "የቆዳ ህክምና",
  "የአባላዘር ምርመራና ህክምና",
  "የሪሀ ምርመራና ህክምና",
  "የወሊድ መቆጣጠሪያ አገልግሎት",
  "ለመንጃ ፈቃድ የሜዲካል ምርመራ",
  "የኩላሊት ኢንፌክሽን ምርመራ",
  "የጨጓራ ባክቴሪያ ምርመራ",
  "የጉበት ምርመራ",
  "የመተንፈሻ አካል ምርመራ",
  "የወባ በሽታ ምርመራ",
  "የደም አይነት ምርመራ",
  "የቤት ለቤት ህክምና",
  "የሽንት ቧንቧ ኢንፌክሽን ምርመራ",
  "የሪፈራል ክትትል አገልግሎት",
  "የታይፎይድና ታይፈስ ምርመራ",
  "አጠቃላይ ህክምና እና የምክር አገልግሎት",
  "ሙሉ የላብራቶሪ ምርመራ አገልግሎት",
  "የአልትራሳውንድ ምርመራ",
  "X-Ray ምርመራ",
];

const icons = ["stethoscope", "heart", "activity", "users", "shield", "blood", "microbe", "activity", "users", "scope", "heart", "shield", "microbe", "heart", "check", "microbe", "scope", "scope", "activity", "microbe", "blood", "home", "microbe", "target", "microbe", "stethoscope", "flask", "scope", "scope"];

export default function AmharicServices() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return <Box ref={sectionRef} component="section" aria-labelledby="amharic-services-title" className={`amharic-services-section ${isVisible ? "is-visible" : ""}`} sx={{ position: "relative", overflow: "hidden", py: { xs: 5.5, md: 8 }, bgcolor: "#eef8f8", fontFamily: '"Noto Sans Ethiopic", "Abyssinica SIL", var(--font-sans)' }}><Box className="service-orb service-orb-one" aria-hidden="true" /><Box className="service-orb service-orb-two" aria-hidden="true" /><Container sx={{ position: "relative" }}><Paper elevation={0} className="amharic-services-heading amharic-services-hero" sx={{ position: "relative", overflow: "hidden", maxWidth: 1010, mx: "auto", mb: { xs: 3.5, md: 4.5 }, px: { xs: 2.5, sm: 4, md: 6 }, py: { xs: 4, md: 5.5 }, textAlign: "center", color: "common.white", borderRadius: 3, background: "linear-gradient(118deg, #075f45 0%, #087e8b 48%, #173b70 100%)" }}><Box className="amharic-hero-glow amharic-hero-glow-one" aria-hidden="true" /><Box className="amharic-hero-glow amharic-hero-glow-two" aria-hidden="true" /><Box sx={{ position: "relative" }}><Chip label="Alliance Specialty Clinic" size="small" sx={{ mb: 2, color: "common.white", bgcolor: "rgba(255,255,255,.15)", border: "1px solid rgba(255,255,255,.3)", fontWeight: 800 }} /><Box sx={{ display: "flex", justifyContent: "center", color: "#9ce9e5", mb: 1.25 }}><Icon name="stethoscope" size={38} /></Box><Typography id="amharic-services-title" component="h2" variant="h2" sx={{ fontFamily: '"Noto Sans Ethiopic", "Abyssinica SIL", var(--font-sans)', fontSize: { xs: "2.1rem", md: "3.5rem" }, color: "common.white", lineHeight: 1.3, textShadow: "0 4px 22px rgba(0,0,0,.2)" }}>የምንሰጣቸው አገልግሎቶች</Typography><Typography sx={{ maxWidth: 710, mx: "auto", mt: 1.75, fontFamily: '"Noto Sans Ethiopic", "Abyssinica SIL", var(--font-sans)', fontSize: { xs: "1rem", md: "1.22rem" }, lineHeight: 1.9, color: "rgba(255,255,255,.91)" }}>ለእርስዎ እና ለቤተሰብዎ የተቀናጀ ምርመራ፣ ህክምና እና ክትትል አገልግሎት</Typography><Box sx={{ mt: 3, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 1 }}><Chip icon={<Icon name="flask" size={16} />} label="የላብራቶሪ ምርመራ" size="small" sx={{ color: "common.white", bgcolor: "rgba(255,255,255,.12)" }} /><Chip icon={<Icon name="scope" size={16} />} label="አልትራሳውንድ እና X-Ray" size="small" sx={{ color: "common.white", bgcolor: "rgba(255,255,255,.12)" }} /><Chip icon={<Icon name="heart" size={16} />} label="ለቤተሰብ የተቀናጀ ክብካቤ" size="small" sx={{ color: "common.white", bgcolor: "rgba(255,255,255,.12)" }} /></Box></Box></Paper><Box className="amharic-services-grid" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(3, 1fr)" }, gap: { xs: 1.25, md: 1.75 } }}>{services.map((service, index) => <Paper component="article" elevation={0} className="amharic-service-card" style={{ "--service-index": index }} key={service} sx={{ minHeight: 108, p: 2, display: "flex", alignItems: "center", gap: 1.5, border: "1px solid #d8e9ea", bgcolor: "common.white", borderRadius: 2, transition: "transform .25s ease, box-shadow .25s ease, border-color .25s ease", "&:hover": { transform: "translateY(-5px)", borderColor: "primary.main", boxShadow: "0 16px 28px rgba(7,84,93,.13)" } }}><Box sx={{ flex: "0 0 auto", width: 42, height: 42, display: "grid", placeItems: "center", borderRadius: "50%", color: "primary.main", bgcolor: "primary.light", fontWeight: 900 }}>{String(index + 1).padStart(2, "0")}</Box><Box><Box sx={{ color: "primary.main", display: "flex", mb: .35 }}><Icon name={icons[index]} size={19} /></Box><Typography component="h3" sx={{ fontFamily: '"Noto Sans Ethiopic", "Abyssinica SIL", var(--font-sans)', fontSize: { xs: ".98rem", md: "1.04rem" }, fontWeight: 800, lineHeight: 1.55, color: "text.primary" }}>{service}</Typography></Box></Paper>)}</Box></Container></Box>;
}
