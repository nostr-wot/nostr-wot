"use client";

import { type ReactNode, useId, useLayoutEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeftIcon, CheckCircleIcon, CloseIcon } from "@/components/icons";
import { BrandLockup } from "@/components/icons/BrandLockup";
import { NetworkPortrait } from "@/components/illustrations/NetworkPortrait";
import { SignerExchange, type SigningState } from "@/components/illustrations/chapters/SignerScene";
import { Badge, Button, Card } from "@/components/ui";
import styles from "./SignerDemo.module.css";

const account = "Luna";

/** The app and account are fictional. No signer connection or publication. */
export function SignerDemo({ children }: { children: ReactNode }) {
  const t = useTranslations("home.demo");
  const [state, setState] = useState<SigningState>("pending");
  const pending = state === "pending";
  const request = useId();
  const summary = useId();
  const outcome = useId();
  const lastChoice = useRef<HTMLButtonElement | null>(null);
  const back = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (!lastChoice.current) return;
    const target = pending ? lastChoice.current : back.current;
    target?.focus({ preventScroll: true });
  }, [pending]);

  function decide(choice: "approved" | "denied", button: HTMLButtonElement) {
    lastChoice.current = button;
    setState(choice);
  }

  return (
    <div className="grid items-center gap-7 md:grid-cols-2 lg:gap-16">
      <div data-reveal className="min-w-0 md:order-last">
        {children}
        <SignerExchange state={state} post={t("outgoing")} reply={t(state === "denied" ? "blocked" : "incoming")} />
      </div>
      <div data-network="demo" className="min-w-0">
        <Card padding="none" className={styles.signer} role="group" aria-labelledby={request} aria-describedby={summary}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4 dark:border-gray-700">
            <BrandLockup />
            <Badge id={request}>{t("label")}</Badge>
          </div>
          <div id={summary}>
            <p className="my-5 text-xl leading-snug text-pretty">
              {t.rich("request", { origin: "notes.example", app: origin => <strong>{origin}</strong> })}
            </p>
            <div className="flex items-start gap-3 rounded-xl bg-gray-50 p-4 dark:bg-gray-950/60">
              <span aria-hidden="true" className="shrink-0"><NetworkPortrait person={0} className="size-10" /></span>
              <div>
                <p className="font-semibold">{account}</p>
                <p className="mt-1 leading-relaxed text-pretty">{t("post")}</p>
              </div>
            </div>
          </div>
          <div className={styles.decision}>
            <div className={styles.choices} inert={!pending}>
              <Button type="button" variant="secondary" onClick={event => decide("denied", event.currentTarget)}>
                {t("deny")}
              </Button>
              <Button type="button" onClick={event => decide("approved", event.currentTarget)}>
                {t("approve")}
              </Button>
            </div>
            <div className={styles.response} inert={pending}>
              <div className="grid w-full">
                {(["approved", "denied"] as const).map(result => (
                  <p
                    key={result}
                    id={state === result ? outcome : undefined}
                    inert={state !== result}
                    className="flex items-start gap-2 text-sm leading-relaxed"
                  >
                    <span aria-hidden="true" className="mt-0.5 shrink-0">
                      {result === "approved"
                        ? <CheckCircleIcon className="size-5" />
                        : <CloseIcon className="size-5 text-rose-700 dark:text-rose-300" />}
                    </span>
                    {t(result, { name: account })}
                  </p>
                ))}
              </div>
              <Button type="button" variant="ghost" size="sm" ref={back} aria-describedby={pending ? undefined : outcome} onClick={() => setState("pending")}>
                <ArrowLeftIcon className="size-4 shrink-0" /> {t("back")}
              </Button>
            </div>
          </div>
          <p className="mt-3 text-center text-sm text-gray-600 dark:text-gray-300">{t("privacy")}</p>
        </Card>
      </div>
    </div>
  );
}
