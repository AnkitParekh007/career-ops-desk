"use client";
// Client-side translations for site chrome (header, footer, docs shell, search), via next-intl.
// The locale comes from the URL: /es/... is Spanish, the root is English.
import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { createTranslator } from "next-intl";
import { localeFromPath, stripLocale } from "@/i18n/config";
import en from "@/messages/en.json";
import es from "@/messages/es.json";
import fr from "@/messages/fr.json";
import de from "@/messages/de.json";
import pt from "@/messages/pt.json";
import it from "@/messages/it.json";
import zh from "@/messages/zh.json";
import tr from "@/messages/tr.json";

const MESSAGES = { en, es, fr, de, pt, it, zh, tr };

export function useI18n() {
  const pathname = usePathname() || "/";
  const locale = localeFromPath(pathname);
  const t = useMemo(() => createTranslator({ locale, messages: MESSAGES[locale], namespace: "ui" }), [locale]);
  return { locale, t, pathname, path: stripLocale(pathname) };
}
