"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Icon from "./icons";

const initialMessage = {
  role: "assistant",
  text: "Hello — I’m the Alliance Care Guide. I can help you find services, appointment information, clinic hours, directions, and contact details. I cannot provide medical advice or emergency assistance.",
};

const prompts = ["How do I request an appointment?", "What services are available?", "Where is the clinic?", "What are the working hours?"];

export default function ClinicAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([initialMessage]);
  const [sending, setSending] = useState(false);
  const inputRef = useRef(null);

  function openAssistant() {
    setOpen(true);
    window.setTimeout(() => inputRef.current?.focus(), 60);
  }

  async function sendMessage(event, presetMessage) {
    event?.preventDefault();
    const message = (presetMessage || input).trim();
    if (!message || sending) return;

    setMessages((current) => [...current, { role: "user", text: message }]);
    setInput("");
    setSending(true);
    try {
      const response = await fetch("/api/clinic-assistant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message }) });
      const payload = await response.json();
      setMessages((current) => [...current, { role: "assistant", text: payload.answer || payload.error || "I could not answer that right now. Please contact the clinic directly." }]);
    } catch {
      setMessages((current) => [...current, { role: "assistant", text: "I could not connect right now. Please call Alliance at +251 966 121 020 or use the Contact page." }]);
    } finally {
      setSending(false);
    }
  }

  return <>
    <button className="clinic-assistant-trigger" type="button" onClick={openAssistant} aria-label="Open Alliance Care Guide" aria-expanded={open} aria-controls="alliance-care-guide"><Icon name="message" size={24} /><span>Care Guide</span></button>
    {open && <section id="alliance-care-guide" className="clinic-assistant-panel" role="dialog" aria-label="Alliance Care Guide"><header><div><span className="assistant-status" aria-hidden="true" /><p>Alliance Care Guide</p><small>Services, visits, and clinic information</small></div><button type="button" onClick={() => setOpen(false)} aria-label="Close care guide"><Icon name="close" size={21} /></button></header><div className="assistant-safety-note">Guidance only — do not share personal health details. For emergencies, contact local emergency services or the nearest emergency department.</div><div className="assistant-messages" aria-live="polite">{messages.map((message, index) => <p className={`assistant-message ${message.role}`} key={`${message.role}-${index}`}>{message.text}</p>)}{sending && <p className="assistant-message assistant typing">Thinking<span>.</span><span>.</span><span>.</span></p>}</div><div className="assistant-prompts" aria-label="Suggested questions">{prompts.map((prompt) => <button type="button" key={prompt} onClick={() => sendMessage(null, prompt)} disabled={sending}>{prompt}</button>)}</div><form onSubmit={sendMessage} className="assistant-form"><label className="sr-only" htmlFor="assistant-message">Ask the Alliance Care Guide</label><input id="assistant-message" ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} maxLength="600" placeholder="Ask about services, appointments, or location" disabled={sending} /><button type="submit" disabled={sending || !input.trim()} aria-label="Send message"><Icon name="arrow" size={19} /></button></form><p className="assistant-footer">Need personal help? <Link href="/contact" onClick={() => setOpen(false)}>Contact Alliance directly</Link>.</p></section>}
  </>;
}
