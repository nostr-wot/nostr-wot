"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircleIcon, KeyIcon, LightningIcon, SettingsIcon } from "@/components/icons";
import { NetworkPortrait } from "@/components/illustrations/NetworkPortrait";
import { Button } from "@/components/ui";
import styles from "./FeatureDemo.module.css";

const actions = { identity: KeyIcon, wallet: LightningIcon, profile: SettingsIcon };
type Topic = keyof typeof actions;

/** A drawing attached to the sample note. Only the local preview changes. */
function LakeSketch({ result }: { result: Topic | null }) {
  return (
    <svg aria-hidden="true" className={styles.sketch} viewBox="0 0 400 98" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="204" cy="43" r="26" fill="#ffb471" stroke="none" />
      <path d="M204 10V4m-19 9-3-5m-11 17-6-3m59-9 3-5m10 18 6-3" stroke="#f39756" strokeWidth="2.5" />
      <path fill="var(--ridge)" d="M29 68Q51 58 73 53L121 21q4-3 8 1l28 23 16-7q4-2 8 1l43 29ZM192 68l31-19 6 2 36-27q4-3 8 0l32 24 16-5 42 25Z" />
      <path d="m108 30 12 2 4-5 10 9 7-1m112 0 8 2 7-6 8 8 9-4M155 45l15 10m57-4 11 6" />
      <path fill="var(--bank)" d="M10 66q19-3 36-12l17-10q7-3 14 1l18 11q15-8 30-3l44 15H15Zm216 2q28-7 53-21 7-4 12-1l37 11 19-4 44 14Z" />
      <path d="M9 68q191 1 382 0M21 76h65m18 0h35m-87 8h55m18 8h40m77-17h50m21 2h40m-95 9h29" opacity=".72" />
      <path d="M177 74h44m-30 8h43m-62 0h7m19 8h14" stroke="#f39756" strokeWidth="3.2" />
      <path d="M75 17q7-2 10 4 1-7 9-8m-57 14q6 0 8 5 2-5 7-6" />
      <g fill="var(--pines)">
        <path d="M296 66l9-14h-5l7-12h-4l8-15 9 15h-4l7 12h-5l9 14Z" />
        <path d="M320 67l12-20h-7l11-17h-6l11-20 11 20h-6l11 17h-7l12 20Z" />
        <path d="M52 68l9-14h-4l7-12h-4l8-15 8 15h-4l7 12h-4l8 14Z" />
      </g>
      <path d="M311 43v25m30-36v36m-273-21v21" />
      {result === "identity" && (
        <path className={styles.signature} pathLength="1" strokeWidth="2.8" d="M302 92q14-8 17-22c4-18-15 29 2 17l14-12q-12 26 8 5c-3 15 13-13 9 2 18-14 3 2 13-2l18-6m-59 17 55-6" />
      )}
      {result === "wallet" && (
        <g className={styles.bolt}>
          <path d="M210 11 181 47h16l-5 26 31-39h-17Z" fill="#ffdf62" strokeWidth="2.8" />
          <path d="m161 41 7 1m65-3 7-2m-67 20-5 3m61-6 5 3" strokeWidth="3" />
        </g>
      )}
    </svg>
  );
}

export function FeatureDemo({ topic }: { topic: Topic }) {
  const t = useTranslations("home.demo");
  const [done, setDone] = useState(false);
  const labelId = useId();
  const statusId = useId();
  const ActionIcon = actions[topic];
  const updated = done && topic === "profile";

  return (
    <div className={styles.scene}>
      <div className={styles.paper} role="group" aria-labelledby={labelId}>
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className={`shrink-0 ${updated ? styles.pop : ""}`}>
            <NetworkPortrait person={0} className={styles.portrait} />
          </span>
          <div className="min-w-0 flex-1">
            <p className={`font-semibold leading-snug ${updated ? styles.updated : ""}`}>{updated ? "Luna Mar" : "Luna"}</p>
            <p className="text-sm leading-snug text-gray-600 dark:text-gray-300">{t(updated ? "profile.bio" : "bio")}</p>
          </div>
          <span id={labelId} className="self-start text-sm font-medium text-primary-dark dark:text-indigo-300">{t("label")}</span>
        </div>
        <p className={styles.post}>{t("post")}</p>
        <LakeSketch result={done ? topic : null} />
        <div className={styles.controls}>
          <p id={statusId} role="status" aria-atomic="true" className="flex items-center gap-2 text-sm leading-snug text-gray-600 dark:text-gray-300">
            {done && <span aria-hidden="true" className={styles.pop}><CheckCircleIcon className="size-5" /></span>}
            {t(`${topic}.${done ? "result" : "hint"}`)}
          </p>
          <Button
            type="button"
            variant={done ? "secondary" : "primary"}
            aria-describedby={done ? labelId : `${labelId} ${statusId}`}
            className={styles.action}
            onClick={() => setDone(!done)}
          >
            <span aria-hidden="true" className="shrink-0">
              {done ? (
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 5v6h6M3.4 11a8.5 8.5 0 1 1 2 7" />
                </svg>
              ) : <ActionIcon className="size-5" />}
            </span>
            {done ? t("replay") : t(`${topic}.action`)}
          </Button>
        </div>
      </div>
    </div>
  );
}
