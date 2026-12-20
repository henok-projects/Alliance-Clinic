"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import PageLayout from "@/components/page-layout";
import PageHero from "@/components/page-hero";
import Icon from "@/components/icons";

const galleryItems = [
  { category: "Diagnostics", image: "/alliance/clinic-1.jpg", alt: "Alliance clinical team with ultrasound equipment", title: "Advanced diagnostic equipment" },
  { category: "Laboratory", image: "/alliance/clinic-2.jpg", alt: "Alliance laboratory professional using a microscope", title: "Laboratory services" },
  { category: "Patient Care", image: "/alliance/clinic-3.jpg", alt: "Alliance clinician performing an ultrasound examination", title: "Ultrasound examination" },
  { category: "Patient Care", image: "/alliance/clinic-4.jpg", alt: "Alliance clinician providing a blood pressure check", title: "Everyday patient care" },
];

const categories = ["All", "Diagnostics", "Laboratory", "Patient Care"];

function GalleryPicker() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
  const images = useMemo(() => selectedCategory === "All" ? galleryItems : galleryItems.filter((item) => item.category === selectedCategory), [selectedCategory]);

  useEffect(() => {
    if (!selectedImage) return undefined;
    const closeOnEscape = (event) => { if (event.key === "Escape") setSelectedImage(null); };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [selectedImage]);

  return <><div className="gallery-tabs"><div>{categories.map((category) => <button type="button" key={category} className={selectedCategory === category ? "active" : ""} aria-pressed={selectedCategory === category} onClick={() => setSelectedCategory(category)}>{category}</button>)}</div></div><div className="gallery-grid">{images.map((item) => <button className="gallery-tile" type="button" key={item.image} onClick={() => setSelectedImage(item)} aria-label={`View ${item.title}`}><span className="gallery-ratio"><img src={item.image} alt={item.alt} /></span><span className="gallery-caption"><span>{item.title}</span></span></button>)}</div>{selectedImage && <div className="gallery-modal" role="dialog" aria-modal="true" aria-label={selectedImage.title} onMouseDown={() => setSelectedImage(null)}><div className="gallery-modal-inner" onMouseDown={(event) => event.stopPropagation()}><button type="button" aria-label="Close image" autoFocus onClick={() => setSelectedImage(null)}><Icon name="close" size={32} /></button><img src={selectedImage.image} alt={selectedImage.alt} /><h3>{selectedImage.title}</h3><p>Press Escape or click outside this image to close.</p></div></div>}</>;
}

export default function GalleryPage() {
  return <PageLayout><PageHero title="Our Clinic Gallery" subtitle="A closer look at our people, diagnostic services, and patient-centered care" /><main id="main-content" className="page-content"><section className="section"><div className="container"><div className="section-heading"><h2>Inside <span>Alliance</span></h2><i className="heading-rule" /><p>Our team, services, and facilities work together to make quality healthcare more accessible to the families we serve.</p></div><GalleryPicker /></div></section><section className="section section-soft"><div className="container gallery-care-grid"><div className="gallery-care-copy"><span className="eyebrow">Care you can see</span><h2>Modern diagnostics. Compassionate people.</h2><p>From laboratory testing and ultrasound to everyday consultations and follow-up care, Alliance is designed to bring essential healthcare services together in one convenient setting.</p><div className="feature-list"><span><i />On-site diagnostic support</span><span><i />Family-focused care</span><span><i />Multilingual communication</span><span><i />Coordinated follow-up</span></div><Link href="/contact#appointment-section" className="button button-lg">Request an Appointment</Link></div><div className="image-decor"><i className="circle tl" /><i className="circle br" /><img src="/alliance/clinic-3.jpg" alt="Clinician providing diagnostic ultrasound care" /></div></div></section></main></PageLayout>;
}
