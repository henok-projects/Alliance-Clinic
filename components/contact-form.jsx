"use client";

import { useState } from "react";

const contactEmail = "info@alliancespecialityclinic.com";

function createMailto(form) {
  const values = Object.fromEntries(new FormData(form));
  const subject = `Alliance clinic website enquiry: ${values.subject}`;
  const body = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "Not provided"}`,
    "",
    "Message:",
    values.message,
  ].join("\n");
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setNotice("Your email application is opening with your message ready to send.");
    window.location.href = createMailto(form);
  }

  return <form className="form-stack" onSubmit={handleSubmit} noValidate>
    <div className="form-grid"><label className="form-field" htmlFor="contact-name">Full Name<input id="contact-name" name="name" type="text" placeholder="Your name" autoComplete="name" required /></label><label className="form-field" htmlFor="contact-email">Email Address<input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label></div>
    <label className="form-field" htmlFor="contact-phone">Phone Number<input id="contact-phone" name="phone" type="tel" placeholder="Your phone number" autoComplete="tel" /></label>
    <label className="form-field" htmlFor="contact-subject">Subject<input id="contact-subject" name="subject" type="text" placeholder="How can we help?" required /></label>
    <label className="form-field" htmlFor="contact-message">Message<textarea id="contact-message" name="message" rows="5" placeholder="Tell us how we can help" required /></label>
    <button type="submit" className="button button-lg form-submit">Send Message</button>
    <p className="form-notice" role="status" aria-live="polite">{notice || <>Submitting opens your email application. You can also email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</>}</p>
  </form>;
}
