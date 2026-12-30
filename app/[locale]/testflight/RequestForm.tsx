"use client";

import { useState, type FormEvent } from "react";
import { RecaptchaScript, requestToken } from "@/components/ui/Recaptcha";
import { useTranslations } from "next-intl";
import { Button, Card, Input, focusRing } from "@/components/ui";

const email = "hello@nostrwot.com";

export default function RequestForm() {
  const t = useTranslations("testflight");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const busy = status === "sending";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setStatus("sending");
    const data = new FormData(event.currentTarget);
    try {
      const recaptchaToken = await requestToken("testflight");
      const response = await fetch("/api/testflight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          appleId: data.get("appleId"),
          consent: data.get("consent") === "on",
          website: data.get("website"),
          recaptchaToken,
        }),
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <Card variant="gradient" role="status" padding="lg">
        <h2 className="text-2xl font-semibold">{t("sent")}</h2>
        <p className="mt-3">{t("confirmation")}</p>
      </Card>
    );
  }

  return (
    <Card>
      <RecaptchaScript />
      <form onSubmit={submit} aria-busy={busy} className="space-y-6">
        <Input
          id="appleId"
          name="appleId"
          type="email"
          label={t("email")}
          hint={t("hint")}
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={254}
          required
          disabled={busy}
        />
        <div hidden aria-hidden="true">
          <label>Website<input name="website" defaultValue="" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <label className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
          <input name="consent" type="checkbox" required disabled={busy} className={`mt-1 size-5 shrink-0 ${focusRing}`} />
          <span className="wrap-anywhere">{t("consent", { email })}</span>
        </label>
        <Button type="submit" disabled={busy} className="w-full">
          {busy ? t("sending") : t("send")}
        </Button>
        {status === "error" && <p role="alert" className="text-red-700 dark:text-red-400">{t("error")}</p>}
        <p className="text-xs text-gray-600 dark:text-gray-300">{t("remove", { email })}</p>
      </form>
    </Card>
  );
}
