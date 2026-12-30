"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Input, TextArea, Button, Card, focusRing, PageHero, ScrollReveal } from "@/components/ui";

import { RecaptchaScript, requestToken } from "@/components/ui/Recaptcha";
import { CONTACT_LIMITS } from "@/lib/contact";

const inquiries = [
  { type: "support", icon: "🛠️", items: ["extension", "api", "bugs", "features"] },
  { type: "media", icon: "📰", items: ["press", "partnerships", "speaking", "collaboration"] },
] as const;

type InquiryType = typeof inquiries[number]["type"];

export default function ContactContent() {
  const t = useTranslations("contact");
  const [selectedType, setSelectedType] = useState<InquiryType | null>(null);
  const [status, setStatus] = useState<"sending" | "success" | "errorMessage" | "genericError" | "limited" | null>(null);
  const isSubmitting = status === "sending";
  const feedback = useRef<HTMLParagraphElement>(null);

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
      <PageHero variant="compact" title={t("hero.title")} subtitle={t("hero.subtitle")} />

      {/* Contact Form Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          {status === "success" && (
            <p role="status" ref={feedback} tabIndex={-1} className="mb-6 text-center text-green-800 dark:text-green-300 scroll-mt-24">
              {t("form.successMessage")}
            </p>
          )}
          {!selectedType ? (
            <ScrollReveal animation="fade-up" delay={100}>
              <h2 className="text-2xl font-bold text-center mb-4">{t("typeSelection.title")}</h2>
              <p className="text-gray-600 dark:text-gray-400 text-center mb-10">
                {t("typeSelection.subtitle")}
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                {inquiries.map(({ type, icon, items }) => (
                  <Card key={type} variant="interactive" className="relative hover:shadow-lg">
                    <div aria-hidden="true" className="text-4xl mb-4">{icon}</div>
                    <h3 className="text-xl font-semibold mb-2">{t(`${type}.title`)}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{t(`${type}.description`)}</p>
                    <ul className="list-disc pl-4 text-sm text-gray-600 dark:text-gray-400 space-y-1 mb-4">
                      {items.map(item => <li key={item}>{t(`${type}.items.${item}`)}</li>)}
                    </ul>
                    <button type="button" className={`text-primary-dark dark:text-indigo-300 font-medium hover:underline after:absolute after:inset-0 ${focusRing}`}
                      onClick={() => { setStatus(null); setSelectedType(type); }}>
                      {t(`${type}.cta`)}
                    </button>
                  </Card>
                ))}
              </div>
            </ScrollReveal>
          ) : (
            <div className="max-w-2xl mx-auto">
              <button type="button" disabled={isSubmitting}
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 flex items-center gap-2"
                onClick={() => {
                  setSelectedType(null);
                  setStatus(null);
                }}
              >
                {t("form.backToOptions")}
              </button>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2">{t(`${selectedType}.subtitle`)}</h2>
                <p className="text-gray-600 dark:text-gray-400">{t(`${selectedType}.formDescription`)}</p>
              </div>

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

      {/* Other Ways */}
      <section className="py-16 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-10">{t("otherWays.title")}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { id: "github", icon: "💻", url: "https://github.com/nostr-wot" },
              { id: "bugReports", icon: "🐛", url: "https://github.com/nostr-wot/nostr-wot-extension/issues" },
            ].map(({ id, icon, url }) => (
              <a key={id} href={url} target="_blank" rel="noopener noreferrer" className={`rounded-xl ${focusRing}`}>
                <Card variant="interactive" className="flex items-start gap-4 h-full">
                  <span className="text-3xl" aria-hidden="true">{icon}</span>
                  <div>
                    <h3 className="font-semibold mb-1">{t(`otherWays.${id}.title`)}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{t(`otherWays.${id}.description`)}</p>
                  </div>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
