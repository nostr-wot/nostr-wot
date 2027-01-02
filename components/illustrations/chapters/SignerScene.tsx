import { NetworkPortrait } from "../NetworkPortrait";
import styles from "./SignerScene.module.css";

const signature = "M139 203q15-10 16-21c2-13-13 29 3 15l10-9q-9 22 7 5-1 11 9-3-2 9 8 1c8-6-6 8 13 0m-45 12 46-5";

/** Shared by the Features animation and the home page request. */
function BrowserNote() {
  return (
    <g data-layer="far" transform="rotate(-5 125 136)">
      <rect x="26" y="60" width="212" height="161" rx="15" fill="#867be3" />
      <rect x="20" y="53" width="212" height="161" rx="15" fill="var(--paper)" />
      <path d="M20 82V68q0-15 15-15h182q15 0 15 15v14Z" fill="var(--bar)" />
      <g strokeWidth="1.6">
        <circle cx="38" cy="68" r="4.6" fill="#ff836b" />
        <circle cx="53" cy="68" r="4.6" fill="#ffcf67" />
        <circle cx="68" cy="68" r="4.6" fill="#70dec2" />
      </g>
      <rect x="100" y="62" width="115" height="12" rx="6" stroke="none" fill="var(--paper)" />
      <g transform="translate(38 92) scale(.5)" stroke="none">
        <NetworkPortrait person={0} />
      </g>
      <path strokeWidth="7" d="M91 105h57" />
      <path stroke="var(--line)" strokeWidth="5" d="M91 119h94" />

      <g strokeWidth="2">
        <circle cx="132" cy="154" r="15" stroke="none" fill="#ffb65b" />
        <path stroke="#f6984e" d="M132 133v-5m-10 8-3-5m23 5 4-5" />
        <path fill="var(--bar)" d="m38 177 50-37 43 26 34-31 48 42Z" />
        <path d="m77 149 9 1 3-5 7 9 7-4m50-4 11 0 4-4 8 8 4-2" />
        <path d="M37 177q31-24 56-10 25-10 49 10Zm108 0q35-22 68 0Z" fill="#aea8ff" />
        <path d="M72 177 62 161h5l-9-16-9 16h5l-10 16Zm114 0 11-18h-6l9-16 9 16h-5l11 18Z" fill="#73dcbf" />
        <path d="M58 163v14m142-16v16M35 177h182M50 184h37m10 5h11m-43 5h20" />
        <path d="M113 183h27m-22 6h13" stroke="#f6984e" strokeWidth="3" />
      </g>
      <path
        className={styles.signature}
        pathLength="1"
        d={signature}
        stroke="var(--indigo)"
        strokeWidth="3"
      />
    </g>
  );
}

function Phone() {
  return (
    <g data-layer="near" transform="rotate(7 369 126)">
      <rect x="304" y="25" width="125" height="215" rx="25" fill="#42338b" />
      <rect x="310" y="20" width="125" height="215" rx="25" fill="#8276f5" />
      <rect x="318" y="28" width="109" height="199" rx="18" fill="var(--paper)" strokeWidth="2" />
      <path d="M305 74v24m0 9v13m131-28v21" strokeWidth="4" />
      <path d="M353 217h39" strokeWidth="4" />
      <circle cx="372" cy="38" r="3.5" stroke="none" fill="currentColor" />
      <g transform="translate(341 52) scale(.78)" stroke="none">
        <NetworkPortrait person={0} />
      </g>
      <path strokeWidth="6" d="M353 125h39" />
      <path strokeWidth="4" stroke="var(--line)" d="M339 137h67" />
      <g transform="translate(374 162) rotate(42)" stroke="#392b63">
        <path d="M-5 14a15 15 0 1 1 10 0v14h7v8H5v4H-5Z" fill="#ffca5b" />
        <circle r="5" cy="-3" fill="var(--paper)" />
      </g>
    </g>
  );
}

const ink = {
  fill: "none", stroke: "currentColor", strokeWidth: 2.8,
  strokeLinecap: "round", strokeLinejoin: "round",
} as const;

function Approval() {
  return (
    <>
      <g data-layer="near" className={styles.seal}>
        <circle cx="415" cy="179" r="35" fill="#2a948b" stroke="#302653" />
        <circle cx="415" cy="175" r="35" fill="#78e3bd" stroke="#302653" />
        <path d="M388 174q2-19 21-24" stroke="#d2ffe8" strokeWidth="4" />
        <g className={styles.pending} fill="#243553" stroke="none">
          <circle cx="401" cy="175" r="4" />
          <circle cx="415" cy="175" r="4" />
          <circle cx="429" cy="175" r="4" />
        </g>
        <path className={styles.check} pathLength="1" d="m399 175 11 12 22-25" stroke="#243553" strokeWidth="7" />
      </g>
      <g data-layer="near" className={styles.rays} stroke="var(--indigo)" strokeWidth="4">
        <path d="m447 142 8-10m-1 23 13-4m-9 21 10 2" />
      </g>
    </>
  );
}

/** The post goes to the signer. Only the signature travels back to the app. */
function SigningFlow() {
  return (
    <>
      <g fill="var(--shadow)" stroke="none">
        <ellipse cx="128" cy="235" rx="98" ry="8" />
        <ellipse cx="445" cy="248" rx="68" ry="7" />
      </g>
      <g stroke="var(--line)" strokeWidth="2.5">
        <path d="M198 92Q306 -22 419 92M423 164Q308 306 183 177" strokeDasharray="4 8" />
        <path d="M358 39l7 12-14 1M262 228l-14-1 9-11" />
      </g>
      <BrowserNote />
      <g transform="translate(80 0)">
        <Phone />
        <Approval />
      </g>

      <g transform="translate(307 35)">
        <g className={styles.post} stroke="#352a60">
          <rect x="-35" y="-22" width="70" height="44" rx="8" fill="#fffefa" />
          <circle cx="-18" cy="-6" r="7" fill="#ff9975" strokeWidth="2" />
          <path d="M-3-6h24m-43 15h30m8 0h7" stroke="#8276e5" strokeWidth="4" />
        </g>
      </g>
      <g transform="translate(303 237)">
        <g className={styles.receipt} stroke="#302653">
          <rect x="-40" y="-18" width="80" height="36" rx="8" fill="#98ebd1" />
          <path transform="scale(.85) translate(-172 -193)" d={signature} strokeWidth="3.2" />
        </g>
      </g>
    </>
  );
}

export function SignerScene({ variant = "chapter" }: { variant?: "chapter" | "walkthrough" }) {
  if (variant === "walkthrough") {
    return (
      <svg className={styles.walkthrough} viewBox="0 -6 560 278" aria-hidden="true" focusable="false" {...ink}>
        <SigningFlow />
      </svg>
    );
  }

  return (
    <svg
      className={styles.scene}
      viewBox="0 0 480 260"
      aria-hidden="true"
      focusable="false"
      {...ink}
    >
      <g fill="var(--shadow)" stroke="none">
        <ellipse cx="128" cy="235" rx="98" ry="8" />
        <ellipse cx="365" cy="248" rx="68" ry="7" />
      </g>
      <path d="M189 94C221 13 289 14 341 92M351 163C298 246 259 247 185 186" stroke="var(--line)" strokeDasharray="4 8" />
      <BrowserNote />
      <Phone />

      <g transform="translate(265 40)">
        <g className={styles.plane} stroke="#342554">
          <path d="m-30-12 60 9-55 24 11-19Z" fill="#ff866c" />
          <path d="M-14 2 30-3-11 8l-14 13Z" fill="#cc574c" strokeWidth="2" />
          <path d="M-11 8 30-3-1 25Z" fill="#ffb783" />
        </g>
      </g>

      <Approval />
      <g transform="translate(269 227)">
        <g className={styles.reply}>
          <circle r="11" fill="#78e3bd" stroke="#302653" strokeWidth="2" />
          <path d="m-5 0 4 4 6-8" stroke="#243553" strokeWidth="2.5" />
        </g>
      </g>
    </svg>
  );
}
