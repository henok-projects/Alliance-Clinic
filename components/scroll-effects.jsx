"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const targets = [
  ".service-detail",
  ".service-help .container",
  ".story-grid",
  ".values-grid",
  ".team-grid",
  ".timeline",
  ".accreditation-grid",
  ".contact-cards",
  ".contact-columns",
  ".appointment-card",
  ".faq-list",
  ".gallery-grid",
  ".gallery-care-grid",
  ".contact-extensions",
];

export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = [...document.querySelectorAll(targets.join(","))];
    if (reduceMotion) {
      elements.forEach((element) => element.classList.add("scroll-in-view"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("scroll-in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7%" });

    elements.forEach((element, index) => {
      element.classList.add("scroll-animate", `scroll-animate-${index % 3}`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
