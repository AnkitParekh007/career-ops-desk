"use client";
// next/link that keeps the visitor in their current language: "/docs/" -> "/es/docs/" on Spanish pages.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeFromPath, localizePath } from "@/i18n/config";

export default function LocaleLink({ href, ...props }) {
  const locale = localeFromPath(usePathname());
  return <Link href={typeof href === "string" ? localizePath(href, locale) : href} {...props} />;
}
