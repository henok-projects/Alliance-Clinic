"use client";
import { useEffect, useState, useRef, type ReactNode } from "react";
import { copy, type Lang } from "./content";
import s from "./banner.module.css";
export function Slides({
  lang,
  children,
}: {
  lang: Lang;
  children: ReactNode[];
}) {
  const [index, set] = useState(0),
    [paused, pause] = useState(false),
    [visible, show] = useState(false),
    [still, reduce] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const c = copy[lang],
    labels =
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
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, []);
  useEffect(() => {
    if (paused || !visible || still) return;
    const id = setInterval(() => set((i) => (i + 1) % children.length), 7000);
    return () => clearInterval(id);
  }, [paused, visible, still, children.length]);
  function move(by: number) {
    pause(true);
    set((index + by + children.length) % children.length);
  }
  return (
    <div ref={root} className={s.slides}>
      {children.map((node, i) => (
        <div className={s.frame} key={i} data-active={i === index}>
          {node}
        </div>
      ))}
      <div className={s.controls} role="group" aria-label={labels[4]}>
        <span aria-live={paused ? "polite" : "off"}>
          0{index + 1} / 0{children.length}
          <span className={s.caption}>
            {" "}
            · {index === 0 ? c.teamCaption : c.labCaption}
          </span>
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
    </div>
  );
}
