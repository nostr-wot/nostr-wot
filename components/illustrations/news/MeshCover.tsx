function Valley() {
  return (
    <>
      <circle cx="301" cy="92" r="33" fill="#FFB471" stroke="none" />
      <path stroke="#F39756" strokeWidth="3" d="M307 49l2-10m17 18 7-9m5 24 12-5" />
      <path fill="#FFFEFA" d="M71 68q-1-10 12-11 4-14 20-10 9 2 10 11 12 0 15 10ZM349 75q2-9 13-8 3-12 17-10 9 2 10 10 12-1 14 8Z" />
      <path d="M80 78h17m8 0h21m248 6h18M66 94q9-1 14 7 2-9 11-11m4 13q6 1 9 6 2-6 8-7" />
      <path fill="#DFDAFF" d="M53 187l82-82q5-6 10-1l25 23 13-5 28 24 29-27 18 7 33-34q5-5 10 0l53 48 17-5 55 52Z" />
      <path fill="#FFFEFA" d="M118 122l17-17q5-6 10-1l18 16-13-3-4 8-10-10-7 10-3-5Zm156-12 17-18q5-5 10 0l21 19-9-3-7 4-8-11-9 11-6-5Z" />
      <path fill="#A5B4FC" d="M44 188q49-51 97-39 31 7 66 36 48-56 92-43 75-24 137 46Z" />
      <path fill="#87DCC2" d="M56 188q76-9 122-38 35-24 73-4 71 36 165 42Z" />
      <path fill="#D9F6EB" d="M69 188q41-32 101-12 46 15 108-7 71-23 131 19Z" />
      <path d="M30 188h420m-256 13h63m9 0h20m-60 12h45m-60 9h34" />
    </>
  );
}

function RadioNode() {
  return (
    <>
      <path d="M191 141l22-78 23 78Z" fill="#FFFEFA" />
      <path d="M207 85h12l-19 25h27l-36 31m16-56 20 25m-27 0 36 31m-52 0h59" />
      <path d="M190 137h47" stroke="#6555EF" strokeWidth="5" />
      <circle cx="213" cy="55" r="11" fill="#FF796D" />
      <path d="M208 54q0-4 4-4" stroke="#FFFEFA" />
      <path d="M195 39q-15 15 0 32m36-32q15 15 0 32m-47-43q-24 26 0 54m58-54q24 26 0 54" stroke="#5C55DC" strokeWidth="5" />
      <path d="M164 64q-48 20-51 84m149-89q25-16 80 38" stroke="#5C55DC" strokeWidth="3.5" strokeDasharray="2 9" />
      <circle cx="119" cy="119" r="6" fill="#FFCF61" />
      <circle cx="299" cy="61" r="6" fill="#FFCF61" />
    </>
  );
}

function Devices() {
  return (
    <>
      {/* A nearby single-board computer with radio and USB ports. */}
      <g transform="rotate(-9 140 187)">
        <rect x="88" y="155" width="99" height="66" rx="8" fill="#3D988C" />
        <rect x="88" y="148" width="99" height="66" rx="8" fill="#70D8BF" />
        <path d="M95 158h50m-49 11h14l6 6m-2 15-9 8H94m42-15h28m-28 6h9l8 11" />
        <path d="M95 152h49" stroke="#FFCF61" strokeWidth="5" strokeDasharray="1 5" />
        <rect x="112" y="170" width="26" height="26" rx="3" fill="#454474" />
        <path d="M118 176h12" stroke="#A5B4FC" />
        <path fill="#FFFEFA" d="M162 157h31v19h-31Zm0 26h31v19h-31Z" />
        <path d="M185 158v17m0 9v17m-16-34h8m-8 26h8" />
        <circle cx="98" cy="206" r="3" fill="#FFFEFA" />
      </g>
      <g transform="rotate(9 342 156)">
        <rect x="296" y="89" width="82" height="135" rx="15" fill="#635BD5" />
        <rect x="301" y="85" width="82" height="135" rx="15" fill="#302B58" />
        <rect x="307" y="91" width="70" height="123" rx="10" fill="#FFFEFA" />
        <path d="M333 98h18m-19 108h20" strokeWidth="4" />
        <path d="M330 121l24 25-12 11v-38l12 11-24 24" stroke="#6555EF" strokeWidth="4" />
        <path fill="#7ED5BE" d="M325 165h35q6 0 6 6v13q0 7-6 7h-24l-12 7 2-7q-7 0-7-7v-13q0-6 6-6Z" />
        <path d="M332 178h.1m10 0h.1m10 0h.1" strokeWidth="5" />
      </g>
    </>
  );
}

export function MeshCover() {
  return (
    <g fill="none" stroke="#393263" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <Valley />
      <RadioNode />
      <Devices />
    </g>
  );
}
