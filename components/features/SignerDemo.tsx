"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { LockOutlineIcon } from "@/components/icons";
import { SignerScene } from "@/components/illustrations/chapters/SignerScene";
import styles from "./SignerDemo.module.css";

const steps = ["request", "approve", "return"] as const;

export function SignerDemo() {
  const t = useTranslations("home.demo");
  const story = useRef<HTMLDivElement>(null);

  // Start with the request on each visit, even after a long stay in the hero.
  useEffect(() => {
    const element = story.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-visible", entry.isIntersecting);
    }, { rootMargin: "-64px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={story} className={`${styles.story} grid items-center gap-6 md:grid-cols-2 lg:gap-x-16`}>
      <h2 className="text-3xl font-bold tracking-tight text-balance md:col-start-2 md:self-end md:text-4xl">
        {t("title")}
      </h2>
      <div data-network="demo" className="mx-auto w-full max-w-lg md:col-start-1 md:row-span-2 md:row-start-1">
        <SignerScene variant="walkthrough" />
      </div>
      <div className="md:col-start-2 md:self-start">
        <ol className="space-y-4 text-pretty text-gray-700 md:text-lg dark:text-gray-200">
          {steps.map((step, index) => (
            <li key={step} className="flex items-start gap-3">
              <span aria-hidden="true" className={styles.number}>{index + 1}</span>
              {t(step)}
            </li>
          ))}
        </ol>
        <p className="mt-6 flex items-start gap-2 text-base font-medium text-primary-dark dark:text-indigo-300">
          <span aria-hidden="true" className="mt-0.5 shrink-0"><LockOutlineIcon className="size-5" /></span>
          {t("key")}
        </p>
      </div>
    </div>
  );
}
