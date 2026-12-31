import { NetworkPortrait } from "../NetworkPortrait";
import styles from "./NewsScene.module.css";

const routes = [
  { person: 2, x: 58, y: 144, path: "M194 48C138 21 66 38 58 98" },
  { person: 1, x: 421, y: 126, path: "M286 48C343 14 400 28 420 80" },
] as const;

function Readers() {
  return routes.map(({ person, x, y, path }) => (
    <g key={person} className={person === 1 ? styles.later : undefined}>
      <g fill="none" stroke="var(--signal)">
        <path d={path} strokeWidth="2.5" strokeDasharray="2 8" opacity=".7" />
        <path className={styles.report} d={path} pathLength="100" strokeWidth="9" />
      </g>
      <g data-layer="far" transform={`translate(${x} ${y})`}>
        <g className={styles.reader}>
          <circle r="45" fill="var(--paper)" stroke="currentColor" strokeWidth="2.5" />
          <g transform="translate(-40 -40)"><NetworkPortrait person={person} /></g>
          <path className={styles.rays} d="M-21 48l-5 10m22-6-1 14m19-16 4 8" stroke="#f39756" strokeWidth="4" />
        </g>
      </g>
    </g>
  ));
}

function Newspaper() {
  return (
    <g data-layer="near" transform="rotate(-4 240 150)" stroke="currentColor" strokeWidth="2.5" fill="none">
      {/* The folded back sheet curls around the lower edge. */}
      <path fill="var(--fold)" d="M143 89Q250 84 361 91L359 214Q358 230 343 230L151 228Z" />
      <path d="M353 98l-2 116" strokeWidth="1.7" />
      <path fill="var(--paper)" d="M124 75Q237 79 345 74L344 212Q344 227 354 226Q350 230 340 230L139 228Q124 227 125 211Z" />
      <path d="M132 84l1 124q-1 11 11 12l185 1" stroke="var(--crease)" strokeWidth="3.5" />

      {/* The lead picture shows a signal rising above a small hillside town. */}
      <path fill="var(--sky)" d="M143 93q92 2 184-1l1 76-185 1Z" />
      <circle cx="289" cy="121" r="16" fill="#ffb471" stroke="none" />
      <path stroke="#f39756" d="M289 101v-3m-19 8-4-4m42 4 4-4m-2 17 5-1" />
      <path strokeWidth="1.7" d="M157 119q5-1 8 4 1-6 7-7m8-8q6-1 8 3 1-4 6-5" />
      <path fill="var(--ridge)" d="M143 157l39-22 12 4 19-15 35 24 19-9 13 3 24-14 24 12v28l-185 1Z" />
      <path fill="var(--bank)" d="M143 163q49-6 76-19 17-8 40 3 26 10 69 14v7l-185 1Z" />
      <path fill="var(--mint)" d="M152 168l9-14h-5l10-19 9 19h-5l9 14Zm137 0 8-13h-4l8-14 8 14h-4l8 13Z" />
      <path fill="#fff3dc" d="M177 168v-15l12-9 11 9v15Zm86 0v-12l9-8 10 8v12Z" stroke="#413971" />
      <path d="M175 153l14-11 13 11m59 4 11-10 12 10" stroke="#ec765b" strokeWidth="4" />
      <path d="M187 167v-7h4v7m80-4v-2" stroke="#413971" />
      <path d="m144 180 183-1m-129 11v20m76-20v20" strokeWidth="1.6" />
      <path d="m145 191 41 1m-41 8h34m-34 9 38-1m102-17 41-1m-41 10h36m-36 9h42" strokeWidth="3.7" />
      <path d="m210 193 51-1m-51 14h35" strokeWidth="7" stroke="var(--signal)" />
    </g>
  );
}

function Transmitter() {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="2.4">
      <path d="M220 151q11-43 20-92 9 49 20 92Z" fill="var(--paper)" />
      <path d="M235 84h10l-15 22h20l-25 23h30l-35 22m15-67 15 22m-20 0 25 23m-30 0 35 22M240 59v-3" />
      <path stroke="var(--signal)" strokeWidth="6" d="M221 151h38" />
      <path d="M216 155h44" />
      <circle className={styles.beacon} cx="240" cy="48" r="10" fill="#ff866c" />
      <path d="M235 47q0-3 4-4" stroke="#fff3d8" />
      <g stroke="var(--signal)" strokeWidth="5">
        <path className={styles.inner} d="M224 33q-14 14 0 30m32-30q14 14 0 30" />
        <path className={styles.middle} d="M215 23q-23 24-1 49m51-49q23 24 1 49" />
        <path className={styles.outer} d="M204 13q-30 35-1 69m73-69q30 35 1 69" />
      </g>
    </g>
  );
}

export function NewsScene() {
  return (
    <svg aria-hidden="true" className={styles.scene} viewBox="0 0 480 260" strokeLinecap="round" strokeLinejoin="round">
      <Readers />
      <path d="M117 245q54 2 144-4m26-1 21-1" stroke="var(--signal)" strokeWidth="3.5" opacity=".35" />
      <Newspaper />
      <Transmitter />
    </svg>
  );
}
