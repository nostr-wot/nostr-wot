import { NetworkPortrait } from "../NetworkPortrait";

function CallWindow() {
  return (
    <g transform="rotate(-4 240 130)">
      <rect x="110" y="43" width="258" height="179" rx="19" fill="#6555EF" />
      <rect x="110" y="35" width="258" height="180" rx="19" fill="#302B58" />
      <g stroke="none">
        <rect x="120" y="45" width="141" height="130" rx="13" fill="#A5B4FC" />
        <circle cx="190" cy="110" r="57" fill="#E0DAFF" stroke="#FFFEFA" strokeWidth="3" />
        <g transform="translate(135 55) scale(1.375)"><NetworkPortrait person={0} /></g>
        <rect x="269" y="45" width="89" height="62" rx="12" fill="#FFE0C9" />
        <g transform="translate(274 45) scale(.775)"><NetworkPortrait person={1} /></g>
        <rect x="269" y="113" width="89" height="62" rx="12" fill="#CDEBFF" />
        <g transform="translate(282 113) scale(.775)"><NetworkPortrait person={2} /></g>
        <circle cx="190" cy="194" r="14" fill="#57507E" />
        <circle cx="229" cy="194" r="14" fill="#57507E" />
        <rect x="254" y="180" width="49" height="28" rx="14" fill="#FF796D" />
        <path d="M266 194q12-11 25 0v4l-8-2v-3q-5-2-9 0v3l-8 2Z" fill="#FFFEFA" />
        <rect x="220" y="189" width="12" height="10" rx="2" fill="#FFFEFA" />
        <path d="M233 192l5-3v10l-5-3Z" fill="#FFFEFA" />
      </g>
      <g fill="none" stroke="#FFFEFA" strokeWidth="2">
        <rect x="187" y="186" width="6" height="10" rx="3" />
        <path d="M184 193a6 6 0 0 0 12 0m-6 6v3" />
      </g>
      <path stroke="#D6D1FF" d="M131 195v-3m6 6v-9m6 13v-17m6 14v-11m6 7v-4" />
    </g>
  );
}

function Reactions() {
  return (
    <>
      <g transform="translate(-4 0) rotate(-12 106 129)">
        <path fill="#FFC855" d="M92 120c9-6 17-19 19-28 2-8 12-7 13 1q2 8-5 22l17-1c10 0 11 10 6 13q5 6-2 12 3 7-5 11 1 7-7 9-16 4-36-4Z" />
        <path d="M142 127h-12m10 12h-11m6 11h-9m-7-35q-5 7-3 15" />
        <rect x="74" y="115" width="20" height="44" rx="5" fill="#70D8BF" />
        <circle cx="84" cy="150" r="2.5" fill="#302B58" stroke="none" />
      </g>
      <path stroke="#F28A4A" strokeWidth="4" d="M83 87l-9-9m21 3-3-14m-19 32-11-2" />
      <g transform="translate(65 0) scale(.84) rotate(9 359 52)">
        <path fill="#FFFEFA" d="M325 94l5-20c-25-24-4-56 30-55 24 0 44 13 42 34s-23 32-50 29Z" />
        <path fill="#FF7468" d="M360 70c-7-7-24-15-21-28 3-10 15-11 21-2 8-10 21-7 22 3 2 10-10 18-22 27Z" />
        <path d="M345 44q1-5 6-4" stroke="#FFE8D5" />
      </g>
      <path fill="#FF7468" d="M398 127c-15-12-21-24-14-30q6-5 12 1 6-12 15-7c11 7-2 23-13 36Z" />
      <path fill="#FFD05E" d="M366 154l11 19 22 3-16 16 5 22-21-10-19 11 3-23-17-15 23-4Z" />
      <path d="M360 184v3m14-3v3m-12 6q5 5 10 0M405 162l9-7m-13 49 8 7" />
      <path d="M88 179q-1 13-13 14 13 1 14 13 1-12 12-14-12 0-13-13Z" fill="#A5B4FC" />
    </>
  );
}

export function CallCover() {
  return (
    <g fill="none" stroke="#302B58" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <CallWindow />
      <Reactions />
    </g>
  );
}
