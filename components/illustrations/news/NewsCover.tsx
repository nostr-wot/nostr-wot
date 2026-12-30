import { CallCover } from './CallCover';
import { ChatCover } from './ChatCover';
import { MeshCover } from './MeshCover';
import { NotesCover } from './NotesCover';
import { PaymentCover } from './PaymentCover';
import { ProfileCover } from './ProfileCover';
import { ProtectionCover } from './ProtectionCover';
import { RelayCover } from './RelayCover';
import { ReleaseCover } from './ReleaseCover';
import { SignerCover } from './SignerCover';

// Match the shared English slug, never a translated headline. More specific
// subjects take precedence when a story also mentions a project or platform.
type CoverProps = { slug: string; seed: number };

function StoryScene({ slug, seed }: CoverProps) {
  const people = [0, 1, 2, 3] as const;
  const first = (seed >>> 11) % people.length;
  const cast = people.map((_, i) => people[(first + i) % people.length]);
  if (/call-reactions|video-call|conference/.test(slug)) return <CallCover />;
  if (/airhop|bluetooth|mesh|offline/.test(slug)) return <MeshCover />;
  if (/security|auth-bypass|protected-|defensive|backup|passkey-recovery-and-event|secret-parsing|nip-78/.test(slug)) return <ProtectionCover />;
  if (/wallet|lightning|payment|bolt12|zap-|nip-(47|a3)|lnbits/.test(slug)) return <PaymentCover />;
  if (/nip-82|software-release|clone-urls|pull-requests|launch/.test(slug)) return <ReleaseCover />;
  if (/profile|follow-|petname|identity|nip-(05|39)|web-of-trust|trust-filter/.test(slug)) return <ProfileCover cast={cast} />;
  if (/message|comment|emoji|groups|nip-(22|44)|chat/.test(slug)) return <ChatCover people={[cast[0], cast[1]]} privateMessage={/nip-44|private-message|encrypted/.test(slug)} />;
  if (/relay|strfry|nostream|citrine|nip-(42|65|66|67|86)/.test(slug)) return <RelayCover flipped={Boolean(seed & 1)} />;
  if (/signer|signing|amber|login|passkey|nip-07/.test(slug)) return <SignerCover person={cast[0]} />;
  return <NotesCover />;
}

const palettes = [
  ['#e2dfff', '#f4f3ff', '#8881de'],
  ['#cff5ef', '#f3faff', '#5bb4b0'],
  ['#ffe1d0', '#fff6ed', '#df957a'],
  ['#d8e9ff', '#f2f4ff', '#7894e3'],
  ['#f7dff1', '#f8f4ff', '#b985c7'],
];

function Web({ color, seed }: { color: string; seed: number }) {
  const shift = seed % 48;
  const points = [[-8, 98], [39, 25 + shift], [116, 62], [52, 125 + shift], [5, 220], [129, 201], [166, 122]];
  const path = (...indices: number[]) => 'M' + indices.map(i => points[i].join(',')).join('L');
  return (
    <g stroke={color} strokeWidth="1.6">
      <path fill="none" opacity=".32" d={path(0, 1, 2, 3, 0, 4, 3, 5, 4) + path(5, 6, 3, 1)} />
      {points.map(([cx, cy], i) => (
        <g key={i}>
          {i % 2 === 1 && <circle cx={cx} cy={cy} r="14" fill="none" opacity=".22" />}
          <circle cx={cx} cy={cy} r={3 + ((seed >> i) & 3)} fill={color} opacity=".55" />
        </g>
      ))}
    </g>
  );
}

/** Rendered once per article by the newsroom CLI. No client-side illustration code. */
export function NewsCover({ slug, seed }: CoverProps) {
  const [base, light, ink] = palettes[seed % palettes.length];
  const tilt = ((seed >>> 6) & 7) - 3;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 480 252">
      <defs>
        <radialGradient id="paper" r="72%">
          <stop stopColor={light} />
          <stop offset="1" stopColor={base} />
        </radialGradient>
      </defs>
      <rect width="480" height="252" fill="url(#paper)" />
      <Web color={ink} seed={seed} />
      <g transform="translate(480 252) scale(-1)">
        <Web color={ink} seed={seed >>> 9} />
      </g>
      <g transform={`rotate(${tilt} 240 126)`}><StoryScene slug={slug} seed={seed} /></g>
    </svg>
  );
}
