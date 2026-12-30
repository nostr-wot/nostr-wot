import { NetworkPortrait, type PortraitIndex } from "../NetworkPortrait";

function Desktop({ person }: { person: PortraitIndex }) {
  return (
    <g>
      <path fill="#a9a2ef" d="m175 162-6 41-19 6q-6 3-3 9h109q4-6-4-9l-19-6-7-42Z" />
      <path fill="#7d75c9" stroke="none" d="m174 184 54-3 2 12-58 4Z" />
      <path d="M169 203h49m-62 8h78" stroke="#ebe8ff" />
      <g transform="rotate(-4 204 113)">
        <rect x="94" y="47" width="227" height="141" rx="16" fill="#7d75c9" />
        <rect x="91" y="41" width="227" height="141" rx="16" fill="#fdfbff" />
        <path fill="#ebe8ff" d="M91 67V57q0-16 16-16h195q16 0 16 16v10Z" />
        <g strokeWidth="2">
          <circle cx="108" cy="54" r="4.5" fill="#ff8866" />
          <circle cx="123" cy="54" r="4.5" fill="#ffcd65" />
          <circle cx="138" cy="54" r="4.5" fill="#78e3bd" />
        </g>
        <path d="M166 54h91" stroke="#fff" strokeWidth="9" />
        <g transform="translate(114 84)" stroke="none">
          <NetworkPortrait person={person} />
        </g>
        <path d="M210 102h35" strokeWidth="8" />
        <path d="M210 119h39m-39 12h34" stroke="#aaa2df" strokeWidth="5" />
      </g>
    </g>
  );
}

function Handset() {
  return (
    <g transform="rotate(8 320 123)">
      <rect x="261" y="36" width="114" height="186" rx="22" fill="#4e429a" />
      <rect x="267" y="31" width="114" height="186" rx="22" fill="#8276f5" />
      <rect x="275" y="39" width="98" height="170" rx="15" fill="#fffdf8" strokeWidth="2" />
      <path d="M312 49h24m-28 150h31M262 76v25m0 11v9m119-20v18" strokeWidth="4" />
      <rect x="289" y="152" width="70" height="35" rx="17.5" fill="#78e3bd" />
      <path d="m314 169 7 7 14-15" strokeWidth="5" />
    </g>
  );
}

function Key() {
  const shape = "M-11 36a38 38 0 1 1 23 0v39h15v14H12v11h11v14H-4l-7-7Z";
  return (
    <g transform="translate(319 101) rotate(53)">
      <path d={shape} transform="translate(5 3)" fill="#f29445" />
      <path d={shape} fill="#ffcc5b" />
      <path d="M-30 1q-1-21 21-29m10 0 4 1M-4 45v54" stroke="#fff2b6" strokeWidth="5" />
      <circle cy="-5" r="13" fill="#f19445" />
      <path d="M-9 1Q-11-10 9-11A11 11 0 0 1-9 1Z" stroke="none" fill="#fffdf8" />
    </g>
  );
}

export function SignerCover({ person }: { person: PortraitIndex }) {
  return (
    <g fill="none" stroke="#322953" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="248" cy="221" rx="137" ry="8" stroke="none" fill="#6257be" opacity=".15" />
      <Desktop person={person} />
      <Handset />
      <Key />
      <path d="m73 78-16-5m21-9L63 49m26-7-5-14M401 82l15-7m-16 21 23 2m-26 11 12 8" stroke="#7162de" strokeWidth="4" />
      <path d="M76 145q2 15 14 17-12 3-14 18-2-15-14-18 12-2 14-17ZM395 167q2 10 10 12-8 1-10 12-2-11-10-12 8-2 10-12Z" fill="#ffca5b" strokeWidth="2.5" />
    </g>
  );
}
