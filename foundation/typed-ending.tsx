"use client";

import { useEffect, useState } from "react";
import type { Lang } from "./content";
import s from "./home.module.css";

export function TypedEnding({ lang, text }: { lang: Lang; text: string }) {
  const [typed, setTyped] = useState<string | null>(null);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const phrase = lang === "en" ? "in Ayat." : "በአያት።";
    const frames: [string, number][] = [];
    function write(value: string) {
      for (let i = 1; i <= value.length; i++)
        frames.push([value.slice(0, i), i === value.length ? 950 : 70]);
    }
    write(phrase);
    for (let i = phrase.length - 1; i >= 0; i--)
      frames.push([phrase.slice(0, i), 38]);
    write(text);
    let timer: number;
    function stop() {
      hero?.removeEventListener("hero-ready", next);
      window.clearTimeout(timer);
      setTyped(null);
    }
    function next() {
      const frame = frames.shift();
      if (!frame) return stop();
      setTyped(frame[0]);
      timer = window.setTimeout(next, frame[1]);
    }
    const hero = document.querySelector("[data-ring-hero]");
    if (!hero || hero.hasAttribute("data-ready")) next();
    else hero.addEventListener("hero-ready", next, { once: true });
    motion.addEventListener("change", stop);
    return () => {
      window.clearTimeout(timer);
      hero?.removeEventListener("hero-ready", next);
      motion.removeEventListener("change", stop);
    };
  }, [lang, text]);
  return (
    <em className={s.ending}>
      <b className={typed === null ? undefined : s.reserved}>{text}</b>
      {typed !== null && <b aria-hidden="true" className={s.typing}>{typed}</b>}
    </em>
  );
}
