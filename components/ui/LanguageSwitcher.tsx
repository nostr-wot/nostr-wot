"use client";

import { languageSwitchPath } from "@/lib/language-switch";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { locales, localeNames, localeISO, type Locale } from "@/i18n/config";
import { ChevronDownIcon } from "@/components/icons";
import { useBlogTranslations } from "@/contexts/BlogTranslationsContext";

export function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations("guides.sidebar");
  const pathname = usePathname();
  const router = useRouter();
  const { translations } = useBlogTranslations();

  const handleChange = (newLocale: Locale) => {
    router.replace(languageSwitchPath(pathname, newLocale, translations), { locale: newLocale });
  };

  return (
    <label className="relative flex cursor-pointer items-center gap-1 rounded-lg p-2 text-sm font-medium text-gray-600 hover:bg-gray-100 focus-within:ring-2 focus-within:ring-violet-500 dark:text-gray-300 dark:hover:bg-gray-800">
      <span aria-hidden="true">{localeISO[locale as Locale]}</span>
      <span aria-hidden="true"><ChevronDownIcon className="size-4" /></span>
      <select
        aria-label={t("language")}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        value={locale}
        onChange={event => handleChange(event.target.value as Locale)}
      >
        {locales.map(loc => <option key={loc} value={loc} lang={loc}>{localeNames[loc]}</option>)}
      </select>
    </label>
  );
}
