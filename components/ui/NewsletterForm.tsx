"use client";

import { useId, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { locales, type Locale } from "@/i18n/config";

import { Button } from "./Button";
import { Input } from "./Input";

export function NewsletterForm({ stacked = false }: { stacked?: boolean }) {
  const id = useId();
  const emailId = `newsletter-email-${id}`;
  const languageId = `newsletter-language-${id}`;
  const storageId = `newsletter-storage-${id}`;
  const t = useTranslations("home.newsletter");
  const u = useTranslations("ui");
  const pageLocale = useLocale();
  const locale = locales.includes(pageLocale as Locale) ? pageLocale as Locale : null;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!locale || status === "loading") return;
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, locale }),
      });

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(u(response.status === 429 ? "subscribeRateLimit" : response.status === 400 ? "subscribeInvalid" : "subscribeError"));
        return;
      }

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setErrorMessage(u("subscribeError"));
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="bg-trust-green/10 border border-trust-green/20 rounded-xl p-4 text-center">
        <p className="text-green-800 dark:text-green-300 font-medium">{t("success")}</p>
        {locale && <p className="mt-2 text-sm">{t("languageHint")}</p>}
      </div>
    );
  }

  return (
    <form aria-busy={status === "loading"} onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <div className={`flex flex-col gap-3 ${stacked ? "" : "sm:flex-row"}`}>
        <label htmlFor={emailId} className="sr-only">
          {t("placeholder")}
        </label>
        <div className="min-w-0 flex-1">
          <Input
            id={emailId}
            type="email"
            maxLength={254}
            aria-describedby={`${languageId} ${storageId}`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("placeholder")}
            required
            autoComplete="email"
            error={status === "error" ? errorMessage : undefined}
            disabled={status === "loading" || !locale}
          />
        </div>
        <Button
          type="submit"
          disabled={status === "loading" || !locale}
          className={stacked ? "w-full" : "sm:self-start whitespace-nowrap"}
        >
          {status === "loading" ? t("subscribing") : t("subscribe")}
        </Button>
      </div>
      {locale && <p id={languageId} className="mt-2 text-sm text-gray-600 dark:text-gray-300">{t("languageHint")}</p>}

      {locale && <p id={storageId} className="mt-3 text-xs text-gray-500 dark:text-gray-400">{t("storageNotice")}</p>}
    </form>
  );
}
