import { NetworkPortrait, type PortraitIndex } from "../NetworkPortrait";

function IdentityCard({ person }: { person: PortraitIndex }) {
  return (
    <g transform="rotate(-6 236 86)">
      <rect x="138" y="39" width="204" height="103" rx="18" fill="#8276f5" />
      <rect x="134" y="33" width="204" height="103" rx="18" fill="#fffdf8" />
      <g transform="translate(146 44)" stroke="none">
        <NetworkPortrait person={person} />
      </g>
      <path d="M242 62h53" strokeWidth="9" />
      <path d="M242 80h71m-71 12h43" stroke="#a79ee0" strokeWidth="5" />
      <g strokeWidth="2.4">
        <circle cx="246" cy="114" r="5" fill="#ff866c" />
        <circle cx="263" cy="114" r="5" fill="#ffca5b" />
        <circle cx="280" cy="114" r="5" fill="#78e3bd" />
      </g>
      <circle cx="326" cy="119" r="25" fill="#3e9c93" />
      <circle cx="326" cy="115" r="25" fill="#78e3bd" />
      <path d="M306 114q1-14 15-19" stroke="#d2ffe8" />
      <path d="M326 104v22m-11-11h22" strokeWidth="5.5" />
    </g>
  );
}

const contacts = [
  { x: 114, y: 170, person: 3 },
  { x: 240, y: 196, person: 0 },
  { x: 365, y: 176, person: 2 },
] as const;

export function ProfileCover({ cast }: { cast: PortraitIndex[] }) {
  return (
    <g fill="none" stroke="#322953" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M114 170Q136 216 240 196 329 217 365 176" stroke="#6555ef" strokeDasharray="3 8" />
      <path d="M114 170Q77 83 167 87M240 196V95m125 81Q411 74 320 66" stroke="#6555ef" />
      <circle cx="105" cy="116" r="6" fill="#ff866c" />
      <circle cx="379" cy="109" r="6" fill="#ffca5b" />
      <circle cx="175" cy="201" r="5" fill="#78e3bd" />
      <circle cx="304" cy="201" r="5" fill="#ff866c" />
      <IdentityCard person={cast[1]} />
      {contacts.map(({ x, y, person }) => (
        <g key={person} transform={`translate(${x} ${y})`}>
          <circle r="35" fill="#fffdf8" />
          <g transform="translate(-30 -30) scale(.75)" stroke="none">
            <NetworkPortrait person={cast[person]} />
          </g>
        </g>
      ))}
      <path d="M110 43 98 31m26 5-3-16m-18 37-17-4M386 64l12-7m-8 20 17 1" stroke="#7465d9" strokeWidth="4" />
      <path d="M65 91q2 13 13 15-11 2-13 15-3-13-14-15 11-2 14-15Zm298-68q2 10 11 12-9 1-11 12-2-11-11-12 9-2 11-12Z" fill="#ffca5b" strokeWidth="2.5" />
    </g>
  );
}
