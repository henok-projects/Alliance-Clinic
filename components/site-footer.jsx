import Link from "next/link";
import Image from "next/image";
import Icon from "./icons";

export default function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-grid">
    <div className="footer-col"><div className="footer-brand"><Image src="/alliance/logo.png" alt="Alliance Specialty Clinic logo" width={72} height={72} sizes="72px" /><span className="footer-brand-label"><b>ALLIANCE</b><small>Internal Medicine Specialty Clinic</small></span></div><p>Alliance Internal Medicine Specialty Clinic provides compassionate, patient-centered care for individuals and families in Addis Ababa.</p></div>
    <div className="footer-col"><h3>Quick Links</h3><ul className="footer-links"><li><Link href="/">Home</Link></li><li><Link href="/services">Services</Link></li><li><Link href="/departments">Care Units</Link></li><li><Link href="/doctors">Our Care Team</Link></li><li><Link href="/about">About Us</Link></li><li><Link href="/gallery">Gallery</Link></li><li><Link href="/contact">Contact</Link></li></ul></div>
    <div className="footer-col"><h3>Our Services</h3><ul className="footer-links"><li><Link href="/services#health-checkups">Health Check-ups</Link></li><li><Link href="/services#urgent-care">Urgent Care</Link></li><li><Link href="/services#chronic-care">Chronic Care</Link></li><li><Link href="/services#diagnostics">Diagnostics</Link></li><li><Link href="/services#home-care">Home Medical Care</Link></li></ul></div>
    <div className="footer-col"><h3>Contact Us</h3><ul className="footer-links footer-contact"><li><Icon name="pin" size={20} /><span>Ayat 49, in front of Hosea Real State, Addis Ababa</span></li><li><Icon name="phone" size={20} /><a href="tel:+251966121020">+251 966 121 020</a></li><li><Icon name="mail" size={20} /><Link href="mailto:info@alliancespecialityclinic.com">info@alliancespecialityclinic.com</Link></li><li><Icon name="clock" size={20} /><span>Mon – Fri: 8:00 AM – 6:00 PM<br />Sat: 8:00 AM – 4:00 PM</span></li></ul></div>
  </div><div className="footer-bottom">© {new Date().getFullYear()} Alliance Internal Medicine Specialty Clinic. All rights reserved.</div></footer>;
}
