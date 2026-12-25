"use client";
import Icon from "@/components/icons";
import { usePathname } from "next/navigation";
import { categories } from "./catalog";
import Link from "next/link";
import { copy, type Lang } from "./content";
import type { Category } from "./services";
import s from "./home.module.css";
// Short-lived handoff within a single tab. Never serialize a choice into navigation.
let pending: Category | undefined;
export function takeSelection() {
  const value = pending;
  pending = undefined;
  return value;
}
export function Request({ lang, id }: { lang: Lang; id: Category }) {
  return (
    <Link
      prefetch={false}
      className={s.primary}
      href={"/" + lang + "/appointment"}
      onNavigate={() => {
        pending = id;
      }}
    >
      <Icon name="calendar" size={20} />
      {copy[lang].request} →
    </Link>
  );
}
export function ShellRequest({
  lang,
  short = false,
}: {
  lang: Lang;
  short?: boolean;
}) {
  const path = usePathname();
  const id = categories.find((value) => path.endsWith("/services/" + value));
  return (
    <Link
      prefetch={false}
      className={s.primary}
      href={"/" + lang + "/appointment"}
      onNavigate={() => {
        pending = id;
      }}
    >
      <Icon name="calendar" size={20} />
      {short ? copy[lang].short : copy[lang].request}
    </Link>
  );
}
