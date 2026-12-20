"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Icon from "./icons";

const links = [["Home", "/"], ["Services", "/services"], ["About", "/about"], ["Gallery", "/gallery"], ["Contact", "/contact"]];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 10);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}><div className="container">
    <div className="header-row">
      <Link href="/" className="brand" onClick={() => setOpen(false)}><img src="/alliance/logo.png" alt="Alliance Specialty Clinic logo" /><span className="brand-label"><b>ALLIANCE</b><small>Internal Medicine Specialty Clinic</small></span></Link>
      <nav className="desktop-nav" aria-label="Primary navigation"><div className="nav-links">{links.map(([label, href]) => <Link key={href} href={href} className={pathname === href ? "active" : ""} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}</div><Link className="button" href="/contact#appointment-section">Book Appointment</Link></nav>
      <button className="menu-button" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} size={24} /></button>
    </div>
    <nav id="mobile-navigation" className={`mobile-nav ${open ? "open" : ""}`} aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={href} href={href} className={pathname === href ? "active" : ""} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}<Link className="button" href="/contact#appointment-section" onClick={() => setOpen(false)}>Book Appointment</Link></nav>
  </div></header>;
}
