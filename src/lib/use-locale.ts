import { usePathname } from "next/navigation";
import { localeOf, type Locale } from "@/lib/i18n";

/**
 * The page's language, read from the URL. The language switch changes the
 * URL without a reload (history.replaceState), Next updates usePathname, and
 * every text that reads this hook follows at once.
 */
export function useLocale(): Locale {
  return localeOf(usePathname());
}
