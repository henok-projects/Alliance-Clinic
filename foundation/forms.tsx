"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { clinic, copy, type Lang } from "./content";
import { services } from "./services";
import { takeSelection } from "./selection";
import { text } from "./pages";
import { slots, today, ethiopic, invalidField } from "./booking";
import { time } from "./hours";
import s from "./interior.module.css";
type Props = { lang: Lang };
const labels = {
  en: {
    steps: [
      "What do you need?",
      "When suits you?",
      "How can we reach you?",
      "Review your request",
    ],
    service: "Service",
    unsure: "Not sure",
    date: "Preferred date (Gregorian)",
    time: "Preferred time in Addis Ababa",
    pick: "Choose a time",
    empty: "No times available. Choose another date.",
    name: "Full name",
    phone: "Phone number",
    email: "Email",
    optional: "optional",
    next: "Continue",
    back: "Back",
    send: "Send request",
    sending: "Sending…",
    error: "Check this field and try again.",
    failed:
      "Nothing was sent. Your entries are still here. Please call or try again.",
    unknown:
      "Delivery could not be confirmed. Call the clinic before trying again.",
    success:
      "Your request was sent. Staff must confirm availability before anything is booked.",
    thanks: "Thank you. Your message was sent.",
    message: "Message",
    feedback: "Feedback",
    contact: "Send a message",
    mayContact: "May we contact you about this feedback?",
    mayPublish: "May we publish an anonymised excerpt?",
    submit: "Send",
    copy: "Copy details",
    copied: "Copied",
    draft: "Open email draft",
    review: "Check the date and time again.",
  },
  am: {
    steps: ["ምን ያስፈልግዎታል?", "መቼ ይመችዎታል?", "እንዴት እናግኝዎት?", "ጥያቄዎን ይገምግሙ"],
    service: "አገልግሎት",
    unsure: "እርግጠኛ አይደለሁም",
    date: "የሚመርጡት ቀን (እ.ኤ.አ.)",
    time: "የሚመርጡት ሰዓት በአዲስ አበባ",
    pick: "ሰዓት ይምረጡ",
    empty: "ክፍት ሰዓት የለም። ሌላ ቀን ይምረጡ።",
    name: "ሙሉ ስም",
    phone: "ስልክ ቁጥር",
    email: "ኢሜይል",
    optional: "አማራጭ",
    next: "ቀጥል",
    back: "ተመለስ",
    send: "ጥያቄውን ይላኩ",
    sending: "በመላክ ላይ…",
    error: "ይህን መስክ ያረጋግጡና እንደገና ይሞክሩ።",
    failed: "ምንም አልተላከም። ያስገቡት መረጃ አለ። ይደውሉ ወይም እንደገና ይሞክሩ።",
    unknown: "መላኩን ማረጋገጥ አልቻልንም። ከመድገምዎ በፊት ይደውሉ።",
    success: "ጥያቄዎ ተልኳል። ቀጠሮዎ የሚጸናው ቡድኑ ሲያረጋግጥ ብቻ ነው።",
    thanks: "እናመሰግናለን። መልዕክትዎ ተልኳል።",
    message: "መልዕክት",
    feedback: "አስተያየት",
    contact: "መልዕክት ይላኩ",
    mayContact: "ስለዚህ አስተያየት ልናነጋግርዎት እንችላለን?",
    mayPublish: "ስምዎን ሳንጠቅስ ከአስተያየትዎ ጥቂቱን ማተም እንችላለን?",
    submit: "ይላኩ",
    copy: "መረጃውን ይቅዱ",
    copied: "ተቀድቷል",
    draft: "የኢሜይል ረቂቅ ይክፈቱ",
    review: "ቀንና ሰዓት እንደገና ያረጋግጡ።",
  },
};
type Kind = "appointment" | "contact" | "feedback";
export function Appointment({ lang }: Props) {
  return <Form lang={lang} type="appointment" />;
}
export function Contact({ lang }: Props) {
  const [feedback, set] = useState(false);
  useEffect(() => {
    const update = () => set(location.hash === "#feedback-section");
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return (
    <div id="feedback-section">
      <div className={s.choices}>
        <a href="#message" aria-current={!feedback ? "page" : undefined}>
          {labels[lang].contact}
        </a>
        <a
          href="#feedback-section"
          aria-current={feedback ? "page" : undefined}
        >
          {labels[lang].feedback}
        </a>
      </div>
      <div hidden={feedback} id="message">
        <Form lang={lang} type="contact" />
      </div>
      <div hidden={!feedback}>
        <Form lang={lang} type="feedback" />
      </div>
    </div>
  );
}
function Form({ lang, type }: Props & { type: Kind }) {
  const l = labels[lang],
    c = copy[lang],
    book = type === "appointment",
    feedback = type === "feedback";
  const [data, set] = useState({
    service: "unsure",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
    message: "",
    website: "",
    mayContact: false,
    mayPublish: false,
  });
  const [step, go] = useState(0),
    [error, mark] = useState(""),
    [state, show] = useState(""),
    [copied, confirm] = useState(false);
  const [now, tick] = useState<Date | null>(null);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (!book) return;
    const selected = takeSelection();
    if (selected) set((d) => ({ ...d, service: selected }));
    tick(new Date());
    const id = setInterval(() => tick(new Date()), 15000);
    return () => clearInterval(id);
  }, [book]);
  const times = data.date ? slots(data.date, now ?? new Date()) : [];
  const validDate = data.date && Number.isFinite(Date.parse(data.date));
  const localDate =
    lang === "am" && validDate ? ethiopic(data.date) + " ዓ.ም." : "";
  const selected =
    services.find((v) => v.id === data.service)?.[lang].name ?? l.unsure;
  const busy = state === "sending";
  const id = type + "-error";
  function update(key: string, value: string | boolean) {
    set((d) => ({
      ...d,
      [key]: value,
      ...(key === "date" ? { time: "" } : {}),
    }));
    mark("");
    show("");
    confirm(false);
  }
  function field(
    key:
      | "name"
      | "phone"
      | "email"
      | "date"
      | "time"
      | "service"
      | "message"
      | "website",
  ) {
    return {
      name: key,
      value: data[key],
      onChange: (
        e: React.ChangeEvent<
          HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >,
      ) => update(key, e.target.value),
      "aria-invalid": error === key,
      "aria-describedby": error === key ? id : undefined,
    };
  }
  function move(index: number, invalid = "") {
    go(index);
    mark(invalid);
    show("");
    confirm(false);
    requestAnimationFrame(() => {
      const el = form.current?.querySelector<HTMLElement>(
        invalid ? '[name="' + invalid + '"]' : "h2",
      );
      el?.focus();
      el?.scrollIntoView({ block: "nearest" });
    });
  }
  function fail(key: string) {
    move(
      book
        ? key === "service"
          ? 0
          : ["date", "time"].includes(key)
            ? 1
            : 2
        : 0,
      key,
    );
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const payload = book
      ? {
          type,
          service: data.service,
          date: data.date,
          time: data.time,
          name: data.name,
          phone: data.phone,
          email: data.email,
          website: data.website,
        }
      : {
          type,
          name: data.name,
          email: feedback && !data.mayContact ? "" : data.email,
          message: data.message,
          website: data.website,
          mayContact: data.mayContact,
          mayPublish: data.mayPublish,
        };
    if (book && step === 0) {
      move(1);
      return;
    }
    const key = invalidField(payload);
    if (book && step === 1 && !["date", "time", "service"].includes(key)) {
      move(2);
      return;
    }
    if (key) {
      fail(key);
      return;
    }
    if (book && step === 2) {
      move(3);
      return;
    }
    show("sending");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      if (body.field) {
        fail(body.field);
        return;
      }
      show(
        res.ok && body.ok ? "done" : res.status === 504 ? "unknown" : "failed",
      );
    } catch {
      show("unknown");
    }
  }
  const details = book
    ? [
        [l.service, selected],
        [l.date, data.date + " " + localDate],
        [l.time, data.time && time(Number(data.time.slice(0, 2)), lang)],
        [l.name, data.name],
        [l.phone, data.phone],
        [l.email, data.email],
      ]
    : [
        [l.name, data.name],
        [l.email, feedback && !data.mayContact ? "" : data.email],
        [feedback ? l.feedback : l.message, data.message],
      ];
  if (state === "done")
    return <p role="status">{book ? l.success : l.thanks}</p>;
  return (
    <form
      className={s.form}
      data-kind={type}
      ref={form}
      noValidate
      onSubmit={submit}
      method="post"
      autoComplete="off"
    >
      <noscript>
        <p>
          {lang === "am"
            ? "ቅጹን ለመላክ JavaScript ያስፈልጋል።"
            : "This form needs JavaScript. You can call the clinic instead."}
        </p>
        <a href={"tel:" + clinic.phone}>{clinic.number}</a>
      </noscript>
      <input
        className={s.trap}
        aria-hidden="true"
        tabIndex={-1}
        {...field("website")}
      />
      {book && (
        <ol className={s.steps}>
          {l.steps.map((v, i) => (
            <li
              key={v}
              aria-current={step === i ? "step" : undefined}
              aria-label={v}
            >
              {i + 1}
            </li>
          ))}
        </ol>
      )}
      <h2 tabIndex={-1}>
        {book ? l.steps[step] : feedback ? l.feedback : l.contact}
      </h2>
      {book && step === 0 && (
        <label>
          {l.service}
          <select {...field("service")} required>
            <option value="unsure">{l.unsure}</option>
            {services.map((v) => (
              <option key={v.id} value={v.id}>
                {v[lang].name}
              </option>
            ))}
          </select>
        </label>
      )}
      {book && step === 1 && (
        <>
          <label>
            {l.date}
            <input
              {...field("date")}
              type="date"
              min={now ? today(now) : undefined}
              required
            />
          </label>
          <div role="status">
            {localDate}
            {data.date && !times.length && <p>{l.empty}</p>}
          </div>
          <label>
            {l.time}
            {lang === "am" && " · " + c.clock}
            <select {...field("time")} disabled={!times.length} required>
              <option value="">{l.pick}</option>
              {times.map((v) => (
                <option key={v} value={v}>
                  {time(Number(v.slice(0, 2)), lang)}
                </option>
              ))}
            </select>
          </label>
        </>
      )}
      {(!book || step === 2) && (
        <>
          {!feedback && (
            <label>
              {l.name}
              <input {...field("name")} required maxLength={120} />
            </label>
          )}
          {book && (
            <label>
              {l.phone}
              <input {...field("phone")} type="tel" required maxLength={24} />
            </label>
          )}
          {!book && (
            <>
              <p>{text[lang].safety}</p>
              <label>
                {feedback ? l.feedback : l.message}
                <textarea
                  {...field("message")}
                  required
                  rows={5}
                  maxLength={2000}
                />
              </label>
            </>
          )}
          {feedback &&
            (["mayContact", "mayPublish"] as const).map((k) => (
              <label key={k}>
                <input
                  type="checkbox"
                  checked={data[k]}
                  onChange={(e) => update(k, e.target.checked)}
                />
                {l[k]}
              </label>
            ))}
          {(!feedback || data.mayContact) && (
            <label>
              {l.email}
              {book ? " (" + l.optional + ")" : ""}
              <input
                type="email"
                {...field("email")}
                required={!book}
                maxLength={160}
              />
            </label>
          )}
        </>
      )}
      {book && step === 3 && (
        <dl>
          {details
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
        </dl>
      )}
      {error && (
        <div role="alert" id={id}>
          {["date", "time"].includes(error) ? l.review : l.error}{" "}
          {error in l ? String(l[error as keyof typeof l]) : ""}
        </div>
      )}
      {(state === "failed" || state === "unknown") && (
        <div role="alert">
          <p>{state === "failed" ? l.failed : l.unknown}</p>
          <div className={s.choices}>
            <a href={"tel:" + clinic.phone}>{c.call}</a>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    details.map((pair) => pair.join(" — ")).join("\n"),
                  );
                  confirm(true);
                } catch {
                  window.getSelection()?.selectAllChildren(form.current!);
                }
              }}
            >
              {copied ? l.copied : l.copy}
            </button>
            <a href={"mailto:" + clinic.email}>{l.draft}</a>
          </div>
        </div>
      )}
      <div className={s.choices}>
        {book && step > 0 && (
          <button type="button" disabled={busy} onClick={() => move(step - 1)}>
            ← {l.back}
          </button>
        )}
        <button type="submit" disabled={busy}>
          {busy ? l.sending : book ? (step === 3 ? l.send : l.next) : l.submit}{" "}
          →
        </button>
      </div>
      <a href={"/" + lang + "/privacy"} target="_blank" rel="noreferrer">
        {text[lang].privacy} ↗
      </a>
    </form>
  );
}
