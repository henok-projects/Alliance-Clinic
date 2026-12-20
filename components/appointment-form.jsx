"use client";

import { useState } from "react";

const appointmentEmail = "info@alliancespecialityclinic.com";
const times = ["08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];

export default function AppointmentForm() {
  const [notice, setNotice] = useState("");
  const today = new Date().toISOString().split("T")[0];

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form));
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      `Preferred date: ${values.date}`,
      `Preferred time: ${values.time}`,
      `Test type: ${values.testType}`,
      "",
      "Additional notes:",
      values.notes || "None",
    ].join("\n");
    setNotice("Your email application is opening with your appointment request ready to send.");
    window.location.href = `mailto:${appointmentEmail}?subject=${encodeURIComponent("Appointment request from Alliance clinic website")}&body=${encodeURIComponent(body)}`;
  }

  return <form className="form-stack" onSubmit={handleSubmit} noValidate>
    <div className="form-grid"><label className="form-field" htmlFor="appointment-name">Full Name<input id="appointment-name" name="name" type="text" placeholder="Your name" autoComplete="name" required /></label><label className="form-field" htmlFor="appointment-email">Email Address<input id="appointment-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label></div>
    <div className="form-grid"><label className="form-field" htmlFor="appointment-phone">Phone Number<input id="appointment-phone" name="phone" type="tel" placeholder="Your phone number" autoComplete="tel" required /></label><label className="form-field" htmlFor="appointment-date">Preferred Date<input id="appointment-date" name="date" type="date" min={today} required /></label></div>
    <div className="form-grid"><label className="form-field" htmlFor="appointment-time">Preferred Time<select id="appointment-time" name="time" defaultValue="" required><option value="" disabled>Select a time</option>{times.map((time) => <option key={time}>{time}</option>)}</select></label><label className="form-field" htmlFor="appointment-test">Service Needed<select id="appointment-test" name="testType" defaultValue="" required><option value="" disabled>Select a service</option><option>Comprehensive Health Check-up</option><option>Emergency or Urgent Care</option><option>Diabetes &amp; Hypertension Care</option><option>Specialist Consultation</option><option>Family Planning &amp; Wellness</option><option>Diagnostic Imaging &amp; Laboratory</option><option>Home Medical Care</option><option>Infection &amp; Disease Care</option></select></label></div>
    <label className="form-field" htmlFor="appointment-notes">Additional Notes<textarea id="appointment-notes" name="notes" rows="3" placeholder="Any specific requirements or questions" /></label>
    <button className="button button-lg form-submit" type="submit">Request Appointment</button>
    <p className="form-notice" role="status" aria-live="polite">{notice || <>Submitting opens your email application. We will confirm availability before your appointment is booked.</>}</p>
  </form>;
}
