"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Icon from "./icons";

const navigation = {
  en: [["Home", "/"], ["Services", "/services"], ["Care Units", "/departments"], ["Our Team", "/doctors"], ["About", "/about"], ["Gallery", "/gallery"], ["Contact", "/contact"]],
  am: [["መነሻ", "/"], ["አገልግሎቶች", "/services"], ["የህክምና ክፍሎች", "/departments"], ["የእኛ ቡድን", "/doctors"], ["ስለ እኛ", "/about"], ["ጋለሪ", "/gallery"], ["ያግኙን", "/contact"]],
};
const socialButtons = [["Facebook", "f"], ["X", "X"], ["TikTok", "tiktok"], ["Telegram", "➤"]];
const labels = {
  en: { appointment: "Book Appointment", language: "Two-language support", follow: "Follow us", address: "Ayat 49, in front of Hosea Real State, Addis Ababa" },
  am: { appointment: "ቀጠሮ ያስይዙ", language: "በሁለት ቋንቋዎች አገልግሎት", follow: "ይከተሉን", address: "አያት 49፣ ከሆሴዓ ሪል እስቴት ፊት ለፊት፣ አዲስ አበባ" },
};

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [language, setLanguage] = useState("en");
  const pathname = usePathname();
  const copy = labels[language];
  const links = navigation[language];

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 10);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("alliance-site-language");
    if (savedLanguage === "am" || savedLanguage === "en") {
      setLanguage(savedLanguage);
      document.documentElement.lang = savedLanguage === "am" ? "am" : "en";
    }
  }, []);

  function changeLanguage(nextLanguage) {
    setLanguage(nextLanguage);
    window.localStorage.setItem("alliance-site-language", nextLanguage);
    document.documentElement.lang = nextLanguage === "am" ? "am" : "en";
  }

  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}><div className="clinic-strip"><div className="container clinic-strip-inner"><div className="clinic-contact-list" aria-label="Clinic contact information"><a className="top-contact" href="tel:+251966121020"><Icon name="phone" size={16} /><strong>+251 966 121 020</strong></a><span className="top-contact top-contact-address"><Icon name="pin" size={16} /><strong>{copy.address}</strong></span><a className="top-contact top-contact-email" href="mailto:info@alliancespecialityclinic.com"><Icon name="mail" size={16} /><strong>info@alliancespecialityclinic.com</strong></a><span className="top-contact top-contact-language"><strong>{copy.language}</strong><span className="language-switcher" role="group" aria-label="Choose website language"><button type="button" className={language === "en" ? "active" : ""} onClick={() => changeLanguage("en")} aria-pressed={language === "en"}>EN</button><button type="button" className={language === "am" ? "active" : ""} onClick={() => changeLanguage("am")} aria-pressed={language === "am"}>አማ</button></span></span></div><div className="social-buttons" aria-label="Alliance social media"><span className="social-label">{copy.follow}</span>{socialButtons.map(([name, symbol]) => <button className={`social-button social-${name.toLowerCase()}`} type="button" key={name} aria-label={`${name} link coming soon`} title={`${name} link will be added soon`}>{symbol === "tiktok" ? <Icon name="tiktok" size={16} /> : <span aria-hidden="true">{symbol}</span>}</button>)}</div></div></div><div className="container">
    <div className="header-row">
      <Link href="/" className="brand" onClick={() => setOpen(false)}><Image src="/alliance/logo.png" alt="Alliance Specialty Clinic logo" width={72} height={72} priority /><span className="brand-label"><b>ALLIANCE</b><small>Internal Medicine Specialty Clinic</small></span></Link>
      <nav className="desktop-nav" aria-label="Primary navigation"><div className="nav-links">{links.map(([label, href]) => <Link key={href} href={href} className={pathname === href ? "active" : ""} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}</div><Link className="button" href="/contact#appointment-section">{copy.appointment}</Link></nav>
      <button className="menu-button" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} size={24} /></button>
    </div>
    <nav id="mobile-navigation" className={`mobile-nav ${open ? "open" : ""}`} aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={href} href={href} className={pathname === href ? "active" : ""} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}<Link className="button" href="/contact#appointment-section" onClick={() => setOpen(false)}>{copy.appointment}</Link></nav>
  </div></header>;
}
