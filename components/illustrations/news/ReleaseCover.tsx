import { NetworkPortrait } from "../NetworkPortrait";

function Rocket() {
  return (
    <g transform="translate(276 79) rotate(32) scale(.96)">
      {/* Exhaust and stabilizers */}
      <path d="M-16 50Q-29 74-5 106L0 90l5 8q21-26 11-48Z" fill="#ff9354" />
      <path d="M-6 52Q-16 64 0 82q12-13 7-30Z" stroke="none" fill="#fff2a5" />
      <path d="M-26 19Q-58 24-54 66q18-25 36-21m44-26q32 5 28 47-18-25-36-21" fill="#f57567" />
      <path d="M-21 41v13q21 7 42 0V41" fill="#9287ef" />
      <path d="M-25 43Q-58-24-2-76q2-2 4 0Q58-24 25 43q-25 9-50 0Z" fill="#fffef7" />
      <path d="M12-56Q45-6 12 45l12-3q25-52-12-98Z" stroke="none" fill="#d6d2ff" />
      <path d="M-26-44Q-18-62-2-76q2-2 4 0 16 14 24 32-27 7-52 0Z" fill="#ff866c" />
      <path d="m-12-55 8-10" stroke="#ffe4bc" strokeWidth="4" />
      <path d="M-28 34q26 8 55 0" strokeWidth="2" />
      <circle r="26" fill="#8276f5" />
      <g transform="rotate(-32) translate(-21 -21) scale(.525)" stroke="none">
        <NetworkPortrait person={3} />
      </g>
      <circle r="21" strokeWidth="2" />
    </g>
  );
}

function OpenBox() {
  return (
    <g>
      <path fill="#6256c1" d="m128 145 88-19 87 22-83 32Z" />
      <path fill="#c6bcff" d="m128 145-24-27 83-18 29 26Z" />
      <path fill="#bbb1ff" d="m216 126 26-27 87 21-26 28Z" />
      <path fill="#fffcf7" d="M141 148q-3-17 14-22-12-25 17-29-1-26 24-25 1-32 24-20 11 6 9 31 12 7 13 29 29-2 33 16 24-4 17 23l-80 29Z" />
      <Rocket />
      <path fill="#fffcf7" d="M144 150q-4-23 16-25 0-27 25-25 23 1 22 27 19-7 22 13 18-3 21 9 8-28 33-7 16-3 13 12l-76 26Z" />
      <path d="M169 145q0-13 13-14m24-4q-6 1-7 6m30 7q-6 2-7 7" stroke="#c4bbf0" />
      <path fill="#9488fb" d="m128 145 92 23 83-20-1 58-82 22-90-23Z" />
      <path fill="#7363dd" d="m220 168 83-20-1 58-82 22Z" />
      <path fill="#a198f8" d="m220 168 83-20 25 26-84 22Z" />
      <path fill="#c4bbff" d="m128 145 92 23-28 28-90-25Z" />
      <path d="m131 152 74 19" stroke="#f5f3ff" />
      <path d="m142 191 20 5m-20 2 11 3" strokeWidth="2.5" />
    </g>
  );
}

export function ReleaseCover() {
  return (
    <g fill="none" stroke="#322953" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="218" cy="219" rx="115" ry="9" fill="#6257be" opacity=".15" stroke="none" />
      <OpenBox />
      <path d="m166 64-19-23m11 36-28-12M93 155l-20 14M331 84l26-13m-17 27 28-2" stroke="#7562d8" strokeWidth="4" />
      <path d="M115 63q2 15 15 18-13 3-15 19-2-16-15-19 13-3 15-18Zm242 77q2 15 15 18-13 3-15 19-2-16-15-19 13-3 15-18Z" fill="#ffcc5b" strokeWidth="2.5" />
      <path d="m224 16 9 4-5 17-10-5Zm-89 21-7 10-15-9 7-9ZM368 50l14-10 6 9-15 10ZM80 110l-9 9 12 11 9-9Z" fill="#76dfb9" strokeWidth="2.5" />
      <circle cx="81" cy="67" r="5" fill="#ff8165" />
      <circle cx="333" cy="198" r="6" fill="#ff8165" />
      <circle cx="348" cy="30" r="5" fill="#ffcc5b" />
    </g>
  );
}
