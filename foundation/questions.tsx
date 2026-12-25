"use client";
import { useState } from "react";
import { faq } from "./pages";
import { copy, clinic, type Lang } from "./content";
import { normalize } from "./search";
import s from "./interior.module.css";
export function VisitQuestions({ lang }: { lang: Lang }) {
  const [query, set] = useState("");
  const c = copy[lang],
    visible = faq(lang).filter(([q, a]) =>
      normalize(q + " " + a).includes(normalize(query)),
    );
  return (
    <>
      <label className={s.filter}>
        {lang === "am" ? "ጥያቄ ይፈልጉ" : "Search questions"}
        <input
          type="search"
          value={query}
          autoComplete="off"
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <p role="status">
        {visible.length ? c.count + " · " + visible.length : c.none}
      </p>
      {!visible.length && <a href={"tel:" + clinic.phone}>{clinic.number}</a>}
      {visible.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          {a === c.schedule ? (
            <a href="#visit">{a} ↑</a>
          ) : a === c.all ? (
            <a href={"/" + lang + "/services"}>{a} →</a>
          ) : (
            <p>{a}</p>
          )}
        </details>
      ))}
    </>
  );
}
