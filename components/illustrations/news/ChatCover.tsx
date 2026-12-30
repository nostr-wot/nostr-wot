import { NetworkPortrait, type PortraitIndex } from "../NetworkPortrait";

function SentMessage() {
  return (
    <g transform="rotate(-8 187 77)">
      <path d="M156 107q-47-8-46-44-1-43 76-43 76 0 76 44 1 42-77 45l-30 14Z" fill="#a9a0ff" />
      <path d="M120 62q1-25 42-30" stroke="#ebe8ff" strokeWidth="4" />
      <g transform="translate(184 63) rotate(-5)">
        <path d="m-39-10 77-11-46 49-8-20Z" fill="#fffdf8" />
        <path d="m-16 8 54-29-41 36-5 13Z" fill="#ff866c" />
        <path d="m-3 15 41-36-12 54Z" fill="#fffdf8" />
      </g>
    </g>
  );
}

function Reply() {
  return (
    <g transform="rotate(7 303 83)">
      <path d="M313 111q-71 6-71-36 1-38 64-38 65 0 65 37 0 25-33 33l3 13Z" fill="#78e3bd" />
      <path d="M255 68q5-17 34-20" stroke="#d2ffe8" strokeWidth="4" />
      <g fill="#322953" stroke="none">
        <circle cx="284" cy="76" r="7" />
        <circle cx="307" cy="76" r="7" />
        <circle cx="330" cy="76" r="7" />
      </g>
    </g>
  );
}

function Padlock() {
  return (
    <g transform="translate(239 180) rotate(6)">
      <path d="M-20-10v-15a20 20 0 1 1 40 0v15h-11v-15a9 9 0 1 0-18 0v15Z" fill="#fffdf8" />
      <rect x="-31" y="-13" width="62" height="52" rx="12" fill="#f49843" />
      <rect x="-31" y="-17" width="62" height="49" rx="12" fill="#ffcc5b" />
      <path d="M-24-4q0-6 7-6h6" stroke="#fff2b6" />
      <path d="M-4 9a7 7 0 1 1 8 0l2 10H-6Z" fill="#322953" strokeWidth="2" />
    </g>
  );
}

export function ChatCover({ people, privateMessage }: { people: [PortraitIndex, PortraitIndex]; privateMessage: boolean }) {
  return (
    <g fill="none" stroke="#322953" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M142 170Q241 236 341 161" stroke="#6555ef" strokeDasharray="4 8" />
      <g transform="translate(132 177)">
        <circle r="48" fill="#fffdf8" />
        <g transform="translate(-42 -42) scale(1.05)" stroke="none">
          <NetworkPortrait person={people[0]} />
        </g>
      </g>
      <g transform="translate(347 179)">
        <circle r="48" fill="#fffdf8" />
        <g transform="translate(-42 -42) scale(1.05)" stroke="none">
          <NetworkPortrait person={people[1]} />
        </g>
      </g>
      <SentMessage />
      <Reply />
      {privateMessage ? <Padlock /> : (
        <g transform="translate(240 181) rotate(8)">
          <circle r="34" fill="#ffca5b" />
          <path strokeWidth="6" d="M-12-9v6m24-6v6" />
          <path d="M-16 6Q0 12 16 6Q0 35-16 6Z" fill="#ff8177" />
          <path d="M-26 2h4m44 0h4" stroke="#ef8762" strokeWidth="5" />
        </g>
      )}
      <path d="m96 68-22-4m27-11L85 40m25-7-6-13M377 56l17-10m-10 25 23-3m-21 17 15 5" stroke="#7562d8" strokeWidth="4" />
      <path d="M77 90q2 14 14 16-12 2-14 16-2-14-14-16 12-2 14-16ZM408 106q2 11 11 13-9 2-11 13-2-11-11-13 9-2 11-13Z" fill="#ffca5b" strokeWidth="2.5" />
    </g>
  );
}
