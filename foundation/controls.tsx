"use client";
import { categories } from "./catalog";
import Icon from "@/components/icons";
import { Art } from "./art";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { normalize, findServices } from "./search";
import { clinic, copy, routes, type Lang } from "./content";
import { status } from "./hours";
import s from "./home.module.css";
type Props = { lang: Lang };
export function Switch({ lang }: Props) {
  const path = usePathname();
  useEffect(() => {
    if (
      path.endsWith("/services") &&
      categories.some((id) => location.hash === "#" + id)
    )
      location.replace(path + "/" + location.hash.slice(1));
    if (path.endsWith("/contact") && location.hash === "#appointment-section")
      location.replace("/" + lang + "/appointment");
  }, [path, lang]);
  const target = lang === "en" ? "am" : "en";
  return (
    <a
      className={s.switcher}
      lang={target}
      href={"/" + target + path.slice(3)}
      onClick={(e) => {
        document.cookie =
          "alliance-language=" +
          target +
          "; Max-Age=31536000; Path=/; SameSite=Lax";
        e.currentTarget.hash = location.hash;
      }}
    >
      {target === "en" ? "English" : "አማርኛ"}
    </a>
  );
}
export function Menu({ lang }: Props) {
  const el = useRef<HTMLDetailsElement>(null);
  return (
    <details
      className={s.menu}
      ref={el}
      onKeyDown={(e) => {
        if (e.key === "Escape" && el.current) {
          el.current.open = false;
          el.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-label={copy[lang].menu}>
        <svg width="25" height="24" stroke="currentColor" strokeWidth="2">
          <path d="M2 6h21M2 12h21M2 18h21" />
        </svg>
      </summary>
      <nav>
        {routes.map((r, i) => (
          <a
            key={r}
            href={"/" + lang + r}
            onClick={() => {
              if (el.current) el.current.open = false;
            }}
          >
            {copy[lang].nav[i]}
          </a>
        ))}
      </nav>
    </details>
  );
}
export function Hours({ lang }: Props) {
  const [text, set] = useState("");
  useEffect(() => {
    const update = () => set(status(new Date(), lang));
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, [lang]);
  const c = copy[lang];
  return (
    <div className={s.hours}>
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <circle cx="12" cy="12" r="9.5" />
        <path d="M12 6v6l4 2" />
      </svg>
      <div>
        <strong>{text || c.schedule}</strong>
        <small>
          {text ? c.schedule + " · " : ""}
          {lang === "am" && c.clock + " · "}
          <a href={"tel:" + clinic.phone}>{c.confirm}</a>
        </small>
      </div>
    </div>
  );
}
export function Finder({ lang }: Props) {
  const c = copy[lang],
    [query, set] = useState(""),
    [filter, choose] = useState<number | null>(null);
  const key = normalize(query);
  const results = findServices(query, filter);
  const active = !!key || filter !== null;
  return (
    <div className={s.finder}>
      <label>
        <svg
          width="25"
          height="25"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 7 7" />
        </svg>
        <input
          type="search"
          autoComplete="off"
          aria-label={c.search}
          placeholder={c.search}
          enterKeyHint="search"
          value={query}
          onChange={(e) => {
            set(e.target.value);
            choose(null);
          }}
        />
      </label>
      <div className={s.chips}>
        {[...c.prompts, c.all].map((label, i) => {
          const index = i === 5 ? -1 : i;
          return (
            <button
              key={label}
              aria-pressed={filter === index}
              onClick={() => {
                choose(index === filter ? null : index);
                set("");
              }}
            >
              {label}
            </button>
          );
        })}
      </div>
      <div role="status">
        {active && (results.length ? c.count + " · " + results.length : c.none)}
      </div>
      {active && (
        <>
          <ul>
            {results.map((item) => (
              <li key={item.id}>
                <a
                  lang={item.id === 13 ? "am" : lang}
                  href={"/" + lang + "/services/" + item.category}
                >
                  {item[lang]} →
                </a>
                <a
                  href={"tel:" + clinic.phone}
                  aria-label={c.phone + " " + item[lang]}
                >
                  {c.phone} ↗
                </a>
              </li>
            ))}
          </ul>
          {!results.length && (
            <a href={"tel:" + clinic.phone}>{clinic.number}</a>
          )}{" "}
          <button
            onClick={() => {
              choose(null);
              set("");
            }}
          >
            {c.clear}
          </button>
        </>
      )}
    </div>
  );
}
export function Journey({ lang }: Props) {
  const c = copy[lang],
    root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const rows = Array.from(el.querySelectorAll("li"));
    const update = () => {
      const index = motion.matches
        ? -1
        : rows.reduce(
            (a, row, i) =>
              row.getBoundingClientRect().top < innerHeight * 0.54 ? i : a,
            0,
          );
      el.style.setProperty(
        "--progress",
        index < 0 ? "1" : String(index / (rows.length - 1)),
      );
      rows.forEach((r, i) => r.toggleAttribute("data-current", index === i));
      el.querySelector("output")!.textContent =
        index < 0 ? "" : "0" + (index + 1);
    };
    update();
    window.addEventListener("scroll", update, { capture: true, passive: true });
    motion.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      motion.removeEventListener("change", update);
    };
  }, []);
  return (
    <section className={s.journey} data-visit-path ref={root}>
      <div className={s.wrap}>
        <div>
          <h2>{c.journey}</h2>
          <div className={s.journeyArt}>
            <Art id="appointment" />
            <output aria-hidden="true" />
          </div>
        </div>
        <ol>
          {c.steps.map(([title, body], i) => (
            <li key={title}>
              <h3>
                <Icon name={["calendar", "users", "flask", "check"][i]} />
                {title}
              </h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
