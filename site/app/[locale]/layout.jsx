import { OTHER_LOCALES } from "@/i18n/config";

// Pre-render /es/, /fr/, ... at build time; any other first segment is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return OTHER_LOCALES.map((locale) => ({ locale }));
}

export default function LocaleLayout({ children }) {
  return children;
}
