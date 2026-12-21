"use client";

import { useState } from "react";
import { Alert, Box, Button, MenuItem, TextField } from "@mui/material";
import { submitInquiry } from "./inquiry-client";

const clinicEmail = "info@alliancespecialityclinic.com";

export default function FeedbackForm() {
  const [notice, setNotice] = useState("");
  const [noticeSeverity, setNoticeSeverity] = useState("success");

  async function submitFeedback(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const values = Object.fromEntries(new FormData(form));
    const body = [
      `Name: ${values.name || "Anonymous"}`,
      `Email: ${values.email || "Not provided"}`,
      `Visit type: ${values.visitType}`,
      `Overall experience: ${values.rating}/5`,
      `Permission to publish feedback: ${values.permission === "yes" ? "Yes" : "No"}`,
      "",
      "Feedback:",
      values.message,
    ].join("\n");
    const result = await submitInquiry({
      type: "feedback",
      name: values.name,
      email: values.email,
      visitType: values.visitType,
      rating: values.rating,
      permission: values.permission,
      message: values.message,
      website: values.website,
    });

    if (result.ok) {
      form.reset();
      setNoticeSeverity("success");
      setNotice("Thank you. Your feedback has been sent to Alliance.");
      return;
    }
    if (result.status !== 503) {
      setNoticeSeverity("error");
      setNotice(result.error || "We could not send your feedback. Please call the clinic or try again shortly.");
      return;
    }

    setNoticeSeverity("info");
    setNotice("Your email application is opening with your feedback ready to send.");
    window.location.href = `mailto:${clinicEmail}?subject=${encodeURIComponent("Patient feedback from Alliance clinic website")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <Box component="form" onSubmit={submitFeedback} noValidate sx={{ display: "grid", gap: 2 }}>
      <input className="form-honeypot" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <TextField name="name" label="Name (optional)" placeholder="Your name" autoComplete="name" fullWidth />
      <TextField name="email" type="email" label="Email (optional)" placeholder="you@example.com" autoComplete="email" fullWidth />
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
        <TextField select required name="visitType" label="Your visit" defaultValue="">
          <MenuItem value="" disabled>Select visit type</MenuItem>
          <MenuItem value="Consultation">Consultation</MenuItem>
          <MenuItem value="Laboratory or imaging">Laboratory or imaging</MenuItem>
          <MenuItem value="Home medical care">Home medical care</MenuItem>
          <MenuItem value="Other">Other</MenuItem>
        </TextField>
        <TextField select required name="rating" label="Overall experience" defaultValue="">
          <MenuItem value="" disabled>Select rating</MenuItem>
          <MenuItem value="5">5 - Excellent</MenuItem>
          <MenuItem value="4">4 - Very good</MenuItem>
          <MenuItem value="3">3 - Good</MenuItem>
          <MenuItem value="2">2 - Needs improvement</MenuItem>
          <MenuItem value="1">1 - Poor</MenuItem>
        </TextField>
      </Box>
      <TextField name="message" label="Your feedback" placeholder="Tell us what went well or what we can improve." required multiline minRows={4} fullWidth />
      <TextField select required name="permission" label="May we contact you or publish an anonymized excerpt?" defaultValue="">
        <MenuItem value="" disabled>Select an option</MenuItem>
        <MenuItem value="yes">Yes, you may contact me or use an anonymized excerpt</MenuItem>
        <MenuItem value="no">No, please use this only to improve service</MenuItem>
      </TextField>
      <Button type="submit" variant="contained" size="large" sx={{ justifySelf: "start" }}>Send Feedback</Button>
      {notice && <Alert severity={noticeSeverity} role="status">{notice}</Alert>}
    </Box>
  );
}
