"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeftIcon, ChevronRightIcon, ExternalLinkIcon, GitHubIcon, GlobeIcon, SettingsIcon } from "@/components/icons";
import { Input, TextArea, Button, Card, focusRing, PageHero } from "@/components/ui";

import { RecaptchaScript, requestToken } from "@/components/ui/Recaptcha";
import { CONTACT_LIMITS } from "@/lib/contact";

const inquiries = [
  { type: "support", Icon: SettingsIcon },
  { type: "media", Icon: GlobeIcon },
] as const;

type InquiryType = typeof inquiries[number]["type"];

export default function ContactContent() {
  const t = useTranslations("contact");
  const [selectedType, setSelectedType] = useState<InquiryType | null>(null);
  const [status, setStatus] = useState<"sending" | "success" | "errorMessage" | "genericError" | "limited" | null>(null);
  const isSubmitting = status === "sending";
  const feedback = useRef<HTMLParagraphElement>(null);
  const formHeading = useRef<HTMLHeadingElement>(null);
  const inquiryButtons = useRef<Partial<Record<InquiryType, HTMLButtonElement | null>>>({});
  const previousType = useRef<InquiryType | null>(null);

  useEffect(() => {
    if (selectedType) formHeading.current?.focus();
    else if (previousType.current && !feedback.current) inquiryButtons.current[previousType.current]?.focus();
    previousType.current = selectedType;
  }, [selectedType]);

  useEffect(() => {
    if (status && status !== "sending") feedback.current?.focus();
  }, [status]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;
    setStatus("sending");
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const recaptchaToken = await requestToken("contact");
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: selectedType,
          name: formData.get("name"),
          email: formData.get("email"),
          organization: formData.get("organization"),
          subject: formData.get("subject"),
          message: formData.get("message"),
          recaptchaToken,
        }),
      });

      if (response.ok) {
        form.reset();
        setSelectedType(null);
        setStatus("success");
      } else {
        setStatus(response.status === 429 ? "limited" : "errorMessage");
      }
    } catch {
      setStatus("genericError");
    }
  }

  return (
    <main>
      <RecaptchaScript />
      <PageHero
        variant="compact"
        title={t("hero.title")}
        subtitle={selectedType ? t(`${selectedType}.formDescription`) : t("hero.subtitle")}
      />

      {/* Contact Form Section */}
      <section className="py-10 sm:py-12">
        <div className="max-w-4xl mx-auto px-6">
          {status === "success" && (
            <p role="status" ref={feedback} tabIndex={-1} className="mb-6 text-center text-green-800 dark:text-green-300 scroll-mt-24">
              {t("form.successMessage")}
            </p>
          )}
          {!selectedType ? (
            <div className="grid gap-5 md:grid-cols-2">
              {inquiries.map(({ type, Icon }) => (
                <Card key={type} variant="interactive" className="relative">
                  <span aria-hidden="true" className="mb-5 block text-primary-dark dark:text-indigo-300">
                    <Icon className="size-7" />
                  </span>
                  <h2>
                    <button
                      type="button"
                      ref={(button) => { inquiryButtons.current[type] = button; }}
                      className={`flex w-full items-center justify-between gap-3 rounded text-left text-xl font-semibold after:absolute after:inset-0 hover:text-primary-dark dark:hover:text-indigo-300 ${focusRing}`}
                      aria-describedby={`contact-${type}`}
                      onClick={() => { setStatus(null); setSelectedType(type); }}
                    >
                      {t(`${type}.title`)}
                      <span aria-hidden="true" className="shrink-0 text-primary-dark dark:text-indigo-300">
                        <ChevronRightIcon className="size-5" />
                      </span>
                    </button>
                  </h2>
                  <p id={`contact-${type}`} className="mt-2 leading-relaxed text-gray-600 dark:text-gray-400">
                    {t(`${type}.description`)}
                  </p>
                </Card>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <button type="button" disabled={isSubmitting}
                className={`mb-4 flex min-h-11 items-center gap-2 rounded text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white ${focusRing}`}
                onClick={() => {
                  setSelectedType(null);
                  setStatus(null);
                }}
              >
                <span aria-hidden="true"><ArrowLeftIcon className="size-4" /></span>
                {t("form.backToOptions")}
              </button>

              <h2 tabIndex={-1} ref={formHeading} className="mb-6 scroll-mt-28 text-2xl font-bold">
                {t(`${selectedType}.title`)}
              </h2>

              {status && status !== "success" && status !== "sending" && (
                <p ref={feedback} tabIndex={-1} role="alert" className="p-4 rounded-lg mb-6 scroll-mt-24 bg-trust-red/10 text-red-700 dark:text-red-300">
                  {t(`form.${status}`)}
                </p>
              )}

              <form onSubmit={handleSubmit} aria-busy={isSubmitting}>
                <fieldset disabled={isSubmitting} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Input
                      label={t("form.name")}
                      name="name"
                      maxLength={CONTACT_LIMITS.name}
                      required
                      placeholder={t("form.namePlaceholder")}
                    />
                    <Input
                      type="email"
                      label={t("form.email")}
                      name="email"
                      maxLength={CONTACT_LIMITS.email}
                      required
                      placeholder={t("form.emailPlaceholder")}
                    />
                  </div>

                  {selectedType === "media" && (
                    <Input
                      label={t("form.organization")}
                      name="organization"
                      maxLength={CONTACT_LIMITS.organization}
                      placeholder={t("form.organizationPlaceholder")}
                    />
                  )}

                  <Input
                    label={t("form.subject")}
                    name="subject"
                    maxLength={CONTACT_LIMITS.subject}
                    required
                    placeholder={
                      selectedType === "support"
                        ? t("form.subjectPlaceholderSupport")
                        : t("form.subjectPlaceholderMedia")
                    }
                  />

                  <TextArea
                    label={t("form.message")}
                    name="message"
                    maxLength={CONTACT_LIMITS.message}
                    required
                    hint={t("form.privacyHint")}
                    rows={6}
                    placeholder={
                      selectedType === "support"
                        ? t("form.messagePlaceholderSupport")
                        : t("form.messagePlaceholderMedia")
                    }
                  />

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {t("form.recaptchaNotice")}{" "}
                        <a
                          href="https://policies.google.com/privacy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-primary"
                        >
                          {t("form.privacyPolicy")}
                        </a>{" "}
                        {t("form.and")}{" "}
                        <a
                          href="https://policies.google.com/terms"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-primary"
                        >
                          {t("form.termsOfService")}
                        </a>{" "}
                        {t("form.apply")}
                      </p>
                    )}
                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting ? t("form.sending") : t("form.sendMessage")}
                    </Button>
                  </div>
                </fieldset>
              </form>
            </div>
          )}
        </div>
      </section>

      <nav aria-label={t("otherWays.title")} className="mx-auto max-w-4xl px-6 pb-12">
        <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2 border-t border-gray-200 pt-5 dark:border-gray-800">
          {[
            { id: "github", Icon: GitHubIcon, url: "https://github.com/nostr-wot" },
            { id: "bugReports", Icon: ExternalLinkIcon, url: "https://github.com/nostr-wot/nostr-wot-extension/issues" },
          ].map(({ id, Icon, url }) => (
            <li key={id}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium text-primary-dark hover:underline dark:text-indigo-300 ${focusRing}`}
              >
                <span aria-hidden="true"><Icon className="size-4" /></span>
                {t(`otherWays.${id}`)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
