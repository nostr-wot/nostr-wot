import { NetworkPortrait } from "../NetworkPortrait";
import styles from "./DeveloperScene.module.css";

/** Code becomes a profile preview. Keep the completed example visible at rest. */
export function DeveloperScene() {
  return (
    <svg viewBox="0 0 480 260" aria-hidden="true" className={styles.scene} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M33 236h350m14 0h42" opacity=".25" />
      <g data-layer="far" transform="rotate(-3 214 130)">
        <rect x="73" y="32" width="294" height="184" rx="17" fill="#8379db" />
        <rect x="65" y="24" width="294" height="184" rx="16" fill="#292648" />
        <path fill="var(--paper)" d="M65 61V40q0-16 16-16h262q16 0 16 16v21Z" />
        <g strokeWidth="2">
          <circle cx="85" cy="43" r="6" fill="#ff816e" />
          <circle cx="105" cy="43" r="6" fill="#ffc95b" />
          <circle cx="125" cy="43" r="6" fill="#7ed5be" />
        </g>
        <path d="m212 35-8 7 8 7m17-14 8 7-8 7m-6-17-5 20" strokeWidth="3.6" />
        <g strokeWidth="8">
          <path d="M92 86h40m13 0h59" stroke="#a5b4fc" />
          <path d="M222 86h62" stroke="#ffb471" />
          <path d="M114 110h18m12 0h33m15 0h24M114 134h64m12 0h15" stroke="#7ed5be" />
          <path className={styles.typing} pathLength="100" d="M114 158h24m16 0h44m12 0h37" stroke="#dfdaff" />
          <path className={styles.prompt} d="m92 174 7 6-7 6" strokeWidth="4" stroke="#7ed5be" />
          <path className={styles.cursor} d="M111 186h16" stroke="#fffefa" strokeWidth="4" />
        </g>
      </g>
      <g data-layer="near" transform="translate(297 60) rotate(7 70 74)">
        <g className={styles.preview}>
          <rect x="5" y="7" width="131" height="159" rx="16" fill="#7ed5be" />
          <rect width="131" height="159" rx="16" fill="var(--paper)" />
          <g transform="translate(25 14)" stroke="none"><NetworkPortrait person={1} /></g>
          <path d="M31 112h68" strokeWidth="9" />
          <path d="M19 129h93m-75 12h55" stroke="#9a96e5" strokeWidth="5" />
          <circle cx="99" cy="82" r="17" fill="#71d9ba" />
          <path d="m92 82 5 5 10-12" stroke="#252146" strokeWidth="4" />
        </g>
      </g>
      <g stroke="#413971">
        <path d="M28 184c-33 0-17 36 5 29" strokeWidth="8" />
        <path d="M20 175q38-7 75 0l-5 38q-2 18-20 18H47q-18 0-21-17Z" fill="#ffb471" />
        <ellipse cx="58" cy="175" rx="37" ry="7" fill="#fffefa" />
        <path d="M28 179q23-6 60 0-26 5-60 0" fill="#78473a" strokeWidth="1.6" />
        <path fill="#fff2db" d="M56 220c-25-15-6-28 1-19 8-12 26 3-1 19Z" stroke="none" />
      </g>
      <path className={styles.steam} d="M40 161c-11-19 14-17 3-35m14 36c-9-9 5-13 3-24" strokeWidth="4" />
      <path d="m414 49 4-19m8 26 16-15m-8 27 17-5" stroke="#f39756" strokeWidth="5" />
    </svg>
  );
}
