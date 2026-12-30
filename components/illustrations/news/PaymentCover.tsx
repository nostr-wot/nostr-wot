function Wallet() {
  return (
    <g transform="rotate(-6 240 146)">
      <path d="M134 101Q134 84 152 81L292 58Q309 57 309 74V182L134 187Z" fill="#4A42A9" />
      {/* A pair of cards peek out of the open fold. */}
      <g transform="rotate(-10 225 82)">
        <rect x="165" y="49" width="121" height="77" rx="9" fill="#79DABF" />
        <path d="M167 63H284V76H167Z" fill="#33887D" stroke="none" />
        <path d="M176 84h26m7 0h6" />
      </g>
      <g transform="rotate(13 281 89)">
        <rect x="208" y="55" width="116" height="65" rx="8" fill="#FFFEFA" />
        <rect x="220" y="64" width="21" height="16" rx="3" fill="#FFD267" />
        <path d="M225 65v14m10-14v14m-9-8h8" strokeWidth="1.7" />
        <path d="M283 69h27m-32 8h15" stroke="#A5B4FC" />
      </g>

      <path d="M134 99q1 17 21 17h164q13 0 13 13v79q0 13-13 13H155q-21 0-21-21Z" fill="#4A42A9" />
      <path d="M134 99q2-11 19-11H319q13 0 13 14v94q0 14-13 14H155q-21 0-21-20Z" fill="#6861E9" />
      <path d="M158 98h153q10 0 10 9v84q0 9-10 9H158q-13 0-13-13v-77q0-12 13-12Z" stroke="#CEC9FF" strokeWidth="2.4" strokeDasharray="4 7" />
      <path fill="#FF8977" d="M330 130q12 0 12 10v23q0 10-12 10h-38a21.5 21.5 0 1 1 0-43Z" />
      <circle cx="293" cy="151.5" r="10" fill="#FFD267" />
      <path d="M289 150q1-4 5-4" stroke="#FFFEFA" strokeWidth="2.5" />

      {/* The bolt projects beyond the stitched edge. */}
      <path d="M238 82l-60 76h35l-14 59 67-82h-38Z" fill="#302B58" />
      <path d="M233 77l-60 76h35l-14 59 67-82h-38Z" fill="#FFDB59" />
      <path d="M218 108l-25 32m34-2h16" stroke="#FFF6C0" strokeWidth="5" />
    </g>
  );
}

function Coins() {
  return (
    <>
      {[198, 186, 174].map(y => (
        <g key={y} transform={`translate(344 ${y})`}>
          <path d="M-36 0v12c0 17 72 17 72 0V0Z" fill="#F49D43" />
          <path d="M-24 10v9m11-7v10m12-10v11m12-11v10m11-12v10" strokeWidth="2.2" />
          <ellipse rx="36" ry="12" fill="#FFD267" />
        </g>
      ))}
      <ellipse cx="344" cy="174" rx="23" ry="6" stroke="#DF8738" strokeWidth="2.5" />
      <g transform="rotate(-25 128 66)">
        <ellipse cx="130" cy="70" rx="29" ry="32" fill="#F49D43" />
        <ellipse cx="124" cy="65" rx="29" ry="32" fill="#FFD267" />
        <ellipse cx="124" cy="65" rx="21" ry="24" stroke="#E08D3D" strokeWidth="2.5" />
        <path d="M124 49q1 13 13 16-11 3-13 16-2-13-13-16 11-3 13-16Z" fill="#FFF8D4" strokeWidth="2.4" />
      </g>
    </>
  );
}

export function PaymentCover() {
  return (
    <g stroke="#302B58" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M92 109q-24 37 7 49M341 51q26 2 33 17" stroke="#6555EF" strokeDasharray="2 9" />
      <path d="M84 81l-13 5m11-23-18-3m25-15-10-9M344 112l8-7m-2 24 13-3" stroke="#F28A4A" strokeWidth="4" />
      <path d="M372 63q1 19 19 21-17 3-19 22-3-19-20-22 18-2 20-21Z" fill="#FF8977" />
      <path d="M102 162q2 16 16 18-14 2-16 17-2-15-16-17 14-2 16-18Z" fill="#79DABF" />
      <Wallet />
      <Coins />
    </g>
  );
}
