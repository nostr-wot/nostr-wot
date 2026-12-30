function Rack() {
  return (
    <>
      <path d="M236 72V46" strokeWidth="5" />
      <circle cx="236" cy="41" r="9" fill="#FF796D" />
      <path d="M219 27q-12 14 0 27m34-27q12 14 0 27m-45-35q-20 20 0 40m56-40q20 20 0 40" stroke="#6555EF" strokeWidth="4.5" />

      <path d="M164 93l19-21q5-6 14-6h88q10 0 15 7l17 20Z" fill="#C5C4FF" />
      <path d="M209 75h62m-70 7h77" stroke="#817AE7" />
      <path d="M179 205v16h25v-16m72 0v16h25v-16" fill="#302B58" />
      <rect x="160" y="89" width="160" height="124" rx="14" fill="#6555EF" />
      <rect x="169" y="98" width="142" height="49" rx="8" fill="#302B58" />
      <path d="M216 116v6m48-6v6" stroke="#FFFEFA" strokeWidth="7" />
      <path d="M231 124q9 12 18 0" stroke="#FFFEFA" strokeWidth="4" />
      <path d="M198 129h9m66 0h9" stroke="#FF8977" strokeWidth="5" />
      {[153, 181].map(y => (
        <g key={y} transform={`translate(169 ${y})`}>
          <rect width="142" height="23" rx="5" fill="#FFFEFA" />
          <path d="M15 8v7m8-7v7m8-7v7m8-7v7m8-7v7m8-7v7" strokeWidth="2.5" />
          <circle cx="109" cy="11.5" r="5" fill="#FFCF61" strokeWidth="2.2" />
          <circle cx="126" cy="11.5" r="5" fill="#70D8BF" strokeWidth="2.2" />
        </g>
      ))}
    </>
  );
}

function Notes() {
  return (
    <>
      {/* A picture arrives from the left. */}
      <g transform="rotate(-14 128 91)">
        <rect x="87" y="52" width="83" height="81" rx="9" fill="#FFFEFA" />
        <rect x="96" y="62" width="65" height="44" rx="4" fill="#CDEBFF" strokeWidth="2.4" />
        <circle cx="142" cy="76" r="8" fill="#FFB471" stroke="none" />
        <path d="M96 96l22-20 17 18 11-7 15 11v4q0 4-4 4h-57q-4 0-4-4Z" fill="#7ED5BE" strokeWidth="2.4" />
        <path d="M100 119h24m10 0h7" />
      </g>
      <path d="M91 116l-10 4m11 6-29 10m35-1-13 6" stroke="#6555EF" />

      {/* A new note travels to the next reader. */}
      <g transform="translate(12 0) rotate(11 347 146)">
        <path d="M308 113h78q10 0 10 10v49q0 10-10 10h-50l-20 15 2-15h-10q-10 0-10-10v-49q0-10 10-10Z" fill="#FFFEFA" />
        <circle cx="320" cy="134" r="10" fill="#FFCF61" />
        <path d="M340 130h38m-38 10h24m-53 14h44m-44 11h29" stroke="#6555EF" strokeWidth="4" />
        <path d="M376 171c-6-5-16-12-11-18q5-5 11 0 6-6 11 0c5 6-6 14-11 18Z" fill="#FF796D" strokeWidth="2.3" />
      </g>
      <path d="M408 109l10-8m-1 20 14-2m-39-17 5-16" stroke="#F28A4A" strokeWidth="4" />
    </>
  );
}

export function RelayCover({ flipped }: { flipped: boolean }) {
  return (
    <g transform={flipped ? "translate(480 0) scale(-1 1)" : undefined} fill="none" stroke="#302B58" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M115 133c-32 58 15 70 60 51M303 95c8-48 80-57 62 18" stroke="#6555EF" strokeDasharray="2 9" />
      <circle cx="122" cy="186" r="7" fill="#FF796D" />
      <circle cx="346" cy="59" r="7" fill="#7ED5BE" />
      <path d="M132 222h218m-226 0h-10m244 0h16" stroke="#817AE7" opacity=".6" />
      <Rack />
      <Notes />
    </g>
  );
}
