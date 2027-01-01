"use client";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import type { Lang } from "./content";
import s from "./home.module.css";
const photos = [
  "meeting.webp",
  "clinic-1.jpg",
  "new/IMG_20270101_093021_313.jpg",
  "conference.webp",
  "clinic-2.jpg",
  "new/-2147483648_-210614.jpeg",
];

export function Slides({ lang }: { lang: Lang }) {
  const [index, set] = useState(0),
    [previous, retain] = useState<number | null>(null),
    [requested, request] = useState(0),
    [ready, start] = useState(false),
    [paused, pause] = useState(false),
    [visible, show] = useState(false),
    [still, reduce] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const labels =
      lang === "am"
        ? ["ቀዳሚ ፎቶ", "ቀጣይ ፎቶ", "አቁም", "ቀጥል", "የክሊኒኩ ፎቶዎች"]
        : [
            "Previous photo",
            "Next photo",
            "Pause slideshow",
            "Play slideshow",
            "Clinic photos",
          ];
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const hero = root.current!.parentElement!;
    const begin = () => start(true);
    if (hero.hasAttribute("data-ready")) begin();
    else hero.addEventListener("hero-ready", begin);
    let onScreen = false;
    const update = () => {
      reduce(motion.matches);
      show(onScreen && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    observer.observe(root.current!);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    update();
    return () => {
      hero.removeEventListener("hero-ready", begin);
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, []);
  const playing = ready && visible && !paused && !still;
  const next = (index + 1) % photos.length;
  useEffect(() => {
    if (!playing || index !== requested) return;
    const timer = window.setTimeout(() => request(next), 6000);
    return () => clearTimeout(timer);
  }, [playing, index, requested, next]);

  // Keep the current photo visible until the incoming image is decoded.
  useEffect(() => {
    if (requested === index) return;
    const img = root.current!.querySelector<HTMLImageElement>(
      '[data-photo="' + requested + '"]',
    )!;
    let active = true;
    img.decode().then(
      () => {
        if (active) {
          retain(index);
          set(requested);
        }
      },
      () => { if (active) request(index); },
    );
    return () => { active = false; };
  }, [requested, index]);

  useEffect(() => {
    if (previous === null) return;
    const timer = window.setTimeout(() => retain(null), 1000);
    return () => clearTimeout(timer);
  }, [previous]);

  function move(by: number) {
    request((requested + by + photos.length) % photos.length);
  }
  return (
    <>
      <div ref={root} className={s.heroPhoto} data-hero-photo aria-hidden="true">
        {photos.map((src, i) =>
          i === previous || i === index || i === requested || (playing && i === next) ? (
            <Image
              key={src}
              src={"/alliance/" + src}
              data-photo={i}
              data-active={index === i}
              data-previous={previous === i}
              alt=""
              fill
              sizes="100vw"
              {...(i === 0 ? { preload: true } : { loading: "eager", fetchPriority: "low" })}
            />
          ) : null,
        )}
      </div>
      <div className={s.controls} role="group" aria-label={labels[4]}>
        <span aria-live={paused ? "polite" : "off"}>
          0{index + 1} / 0{photos.length}
        </span>
        <button type="button" aria-label={labels[0]} onClick={() => move(-1)}>
          ←
        </button>
        {!still && (
          <button
            type="button"
            aria-label={labels[paused ? 3 : 2]}
            onClick={() => pause(!paused)}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden
            >
              <path
                d={paused ? "M3 1L15 8L3 15Z" : "M3 2H6V14H3ZM10 2H13V14H10Z"}
              />
            </svg>
          </button>
        )}
        <button type="button" aria-label={labels[1]} onClick={() => move(1)}>
          →
        </button>
      </div>
    </>
  );
}
