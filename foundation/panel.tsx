"use client";
import { useRef, useState, useEffect } from "react";
import Icon from "@/components/icons";
import { guide, urgent, type Reply } from "./guide";
import { emergency } from "./pages";
import type { Lang } from "./content";
import s from "./footer.module.css";

type Turn = { question: string; reply?: Reply };
export function Panel({ lang, replies }: { lang: Lang; replies: Reply[] }) {
  const g = guide[lang],
    dialog = useRef<HTMLDialogElement>(null),
    thread = useRef<HTMLDivElement>(null),
    pending = useRef<AbortController | null>(null);
  const [ready, setReady] = useState(false),
    [turns, setTurns] = useState<Turn[]>([]),
    [draft, setDraft] = useState("");
  const last = turns.at(-1),
    busy = last && !last.reply;
  useEffect(() => {
    setReady(true);
    return () => pending.current?.abort();
  }, []);
  useEffect(() => {
    const el = thread.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    const answer = el.lastElementChild?.lastElementChild;
    if (answer && answer.clientHeight > el.clientHeight)
      el.scrollTop =
        answer.getBoundingClientRect().top -
        el.getBoundingClientRect().top +
        el.scrollTop;
  }, [turns]);
  async function ask(value: string) {
    const question = value.trim();
    if (!question) return;
    if (urgent(question)) {
      pending.current?.abort();
      pending.current = null;
      setDraft("");
      setTurns([{ question: "", reply: { answer: emergency[lang] } }]);
      return;
    }
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setTurns((previous) => [...previous.slice(-9), { question }]);
    const prepared = replies[g.topics.indexOf(question)];
    const fallback = { answer: g.error };
    const response: Promise<Reply> = prepared
      ? Promise.resolve(prepared)
      : fetch("/api/clinic-assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.any([
            controller.signal,
            AbortSignal.timeout(9000),
          ]),
          body: JSON.stringify({ lang, message: question }),
        })
          .then((res) => (res.ok ? res.json() : fallback))
          .catch(() => fallback);
    const [reply] = await Promise.all([
      response,
      new Promise((resolve) => setTimeout(resolve, 1000)),
    ]);
    if (controller.signal.aborted) return;
    pending.current = null;
    setTurns((previous) => [...previous.slice(0, -1), { question, reply }]);
  }
  if (!ready) return null;
  return (
    <>
      <button
        className={s.trigger}
        type="button"
        aria-label={g.title}
        title={g.title}
        aria-haspopup="dialog"
        onClick={() => {
          const panel = dialog.current;
          panel?.showModal();
          panel?.querySelector("." + s.prompts)?.scrollTo(0, 0);
          thread.current?.scrollTo(0, 0);
        }}
      >
        <Icon name="message" size={24} />
        <span>{g.title}</span>
      </button>
      <dialog
        className={s.guide}
        ref={dialog}
        aria-labelledby="guide-title"
        onClose={() => {
          pending.current?.abort();
          pending.current = null;
          setTurns([]);
          setDraft("");
          dialog.current?.scrollTo(0, 0);
        }}
      >
        <div className={s.guideHead}>
          <div>
            <h2 id="guide-title">{g.heading}</h2>
            <p>{g.subtitle}</p>
          </div>
          <button aria-label={g.close} onClick={() => dialog.current?.close()}>
            <Icon name="close" size={21} />
          </button>
        </div>
        <aside>
          <strong>{g.notice}</strong> {emergency[lang]}
          <p lang={lang === "en" ? "am" : "en"}>
            {lang === "en" ? emergency.am : emergency.en}
          </p>
        </aside>
        <div
          className={s.thread}
          ref={thread}
          role="log"
          aria-label={g.title}
          tabIndex={0}
        >
          <div className={s.bubble}>{g.welcome}</div>
          {turns.map(({ question, reply }, i) => (
            <div key={i}>
              {question && <div className={s.mine}>{question}</div>}
              <div className={s.bubble} role="status">
                {reply ? (
                  <>
                    {reply.answer}
                    {reply.href && <a href={reply.href}>{reply.label} →</a>}
                  </>
                ) : (
                  <span
                    className={s.thinking}
                    role="img"
                    aria-label={g.thinking}
                  >
                    <i />
                    <i />
                    <i />
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className={s.prompts}>
          {[2, 3, 0, 1, 4].map((i) => (
            <button
              key={i}
              aria-disabled={!!busy}
              onClick={() => void ask(g.topics[i])}
            >
              {g.topics[i]}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!busy || urgent(draft)) {
              void ask(draft);
              setDraft("");
            }
          }}
        >
          <input
            aria-label={g.question}
            placeholder={g.question}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            required
            id="question"
            maxLength={600}
            autoComplete="off"
          />
          <button
            aria-label={g.send}
            disabled={!draft.trim() || (!!busy && !urgent(draft))}
          >
            <Icon name="arrow" size={23} />
          </button>
        </form>
        <div className={s.support}>
          {g.personal} <a href={"/" + lang + "/contact"}>{g.direct}</a>
        </div>
      </dialog>
    </>
  );
}
