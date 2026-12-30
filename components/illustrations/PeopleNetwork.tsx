"use client";

import { useLayoutEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { GlobeIcon, PhoneIcon } from "@/components/icons";
import { focusRing } from "@/components/ui/focus-ring";
import { NetworkPortrait } from "./NetworkPortrait";
import { startNetwork } from "./network/motion";
import styles from "./PeopleNetwork.module.css";

interface NetworkProps {
  pathname: string;
  paused: boolean;
  onToggle: () => void;
}

export default function PeopleNetwork({ pathname, paused, onToggle }: NetworkProps) {
  const t = useTranslations("common.motion");
  const sky = useRef<HTMLDivElement>(null);
  const control = useRef<HTMLButtonElement>(null);
  const network = useRef<ReturnType<typeof startNetwork> | null>(null);
  const initiallyPaused = useRef(paused);

  useLayoutEffect(() => {
    network.current = startNetwork(sky.current!, control.current!, initiallyPaused.current);
    return () => network.current?.destroy();
  }, []);

  useLayoutEffect(() => network.current?.navigate(), [pathname]);

  useLayoutEffect(() => network.current?.pause(paused), [paused]);

  const label = t(paused ? "play" : "pause");
  return (
    <>
      <div ref={sky} className={styles.sky} aria-hidden="true">
        <canvas />
        {([0, 3, "browser", 1, 2, "android"] as const).map(item => (
          <div key={item} className={styles.node}>
            {typeof item === "number" ? <NetworkPortrait person={item} className="size-full" />
              : item === "browser" ? <GlobeIcon className="size-14" /> : <PhoneIcon className="size-14" />}
            {item === 0 && (
              <svg className={styles.reaction} viewBox="0 0 46 44">
                <path fill="#fff" d="M4 39 7 29C-3 18 6 3 22 2S47 12 44 23Q39 38 19 35Z" />
                <path fill="#ff7468" d="M23 29C18 24 11 22 12 15Q14 7 23 13Q31 5 34 14C36 20 28 25 23 29" />
              </svg>
            )}
            {item === 1 && (
              <svg className={styles.reaction} viewBox="0 0 46 44">
                <path fill="#fff" d="m41 40-2-11C49 18 40 3 24 2S-1 12 2 23Q7 38 27 35Z" />
                {[14, 22, 30].map(x => <circle key={x} cx={x} cy="19" r="2.7" fill="#6555ef" />)}
              </svg>
            )}
          </div>
        ))}
      </div>
      <button type="button" hidden ref={control} title={label} aria-label={label} onClick={onToggle} className={`${styles.pause} ${focusRing}`}>
        <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M5 3 17 10 5 17Z" /> : <path d="M5 4h3.5v12H5zm6.5 0H15v12h-3.5z" />}
        </svg>
      </button>
    </>
  );
}
