// Eigene Editorial-SVGs (MIT, Teil dieses Repos) – keine fremden Bilder, keine externen URLs.
import type { ReactNode } from 'react';
import type { IllustrationKey } from '../data/stations';

const C = {
  sand: '#F3DDB3',
  sandDark: '#D9B57A',
  gold: '#B8862B',
  ink: '#2B1D14',
  karmesin: '#8B1E2D',
  sky: '#F9ECD4',
  night: '#1F2A44',
};

const stroke = { stroke: C.ink, strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const ART: Record<IllustrationKey, ReactNode> = {
  plaza: (
    <>
      <rect x="10" y="26" width="100" height="44" fill={C.sand} {...stroke} />
      <rect x="44" y="12" width="32" height="14" fill={C.sandDark} {...stroke} />
      <circle cx="60" cy="19" r="4" fill={C.sky} {...stroke} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${16 + i * 13} 70v-14a5.5 5.5 0 0 1 11 0v14`} fill={C.karmesin} fillOpacity={0.85} {...stroke} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <circle key={`m${i}`} cx={21.5 + i * 13} cy={40} r={3} fill="none" {...stroke} />
      ))}
      <path d="M10 32h100" {...stroke} />
    </>
  ),
  muschel: (
    <>
      <rect x="18" y="8" width="84" height="64" rx="3" fill={C.sand} {...stroke} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const x = 30 + c * 20 + (r % 2) * 10;
          const y = 22 + r * 18;
          return (
            <g key={`${r}-${c}`} transform={`translate(${x} ${y})`}>
              <path d="M-6 3 0 -6 6 3Q0 6 -6 3Z" fill={C.sandDark} {...stroke} strokeWidth={1.1} />
              <path d="M0 -6v8M-3 -1.5 -1.5 3.5M3 -1.5 1.5 3.5" {...stroke} strokeWidth={0.8} />
            </g>
          );
        }),
      )}
      <path d="M52 72V58a8 8 0 0 1 16 0v14" fill={C.karmesin} {...stroke} />
    </>
  ),
  tuerme: (
    <>
      <path d="M22 72V30l8-10 8 10v42zM82 72V30l8-10 8 10v42z" fill={C.sand} {...stroke} />
      <path d="M38 72V44h44v28z" fill={C.sandDark} {...stroke} />
      <path d="M44 44a16 16 0 0 1 32 0" fill={C.sand} {...stroke} />
      <path d="M60 28v-6M57 25h6" {...stroke} />
      <path d="M27 40h6M87 40h6M27 52h6M87 52h6" {...stroke} />
      <path d="M54 72V60a6 6 0 0 1 12 0v12" fill={C.karmesin} {...stroke} />
      <path d="M6 72h108" {...stroke} />
    </>
  ),
  fassade: (
    <>
      <rect x="20" y="8" width="80" height="64" fill={C.sand} {...stroke} />
      <path d="M20 30h80M20 50h80M46 8v64M74 8v64" {...stroke} strokeWidth={1} />
      <circle cx="60" cy="40" r="8" fill={C.sandDark} {...stroke} />
      <path d="M26 16q4-4 8 0t8 0M78 16q4-4 8 0t8 0M26 58q4-4 8 0t8 0" {...stroke} strokeWidth={1} fill="none" />
      {/* Totenschädel mit Frosch */}
      <g transform="translate(86 60)">
        <circle r="5" fill={C.sky} {...stroke} strokeWidth={1.1} />
        <circle cx="-1.8" cy="0" r="1" fill={C.ink} />
        <circle cx="1.8" cy="0" r="1" fill={C.ink} />
        <ellipse cx="0" cy="-6" rx="3.6" ry="2.2" fill={C.karmesin} {...stroke} strokeWidth={0.9} />
      </g>
    </>
  ),
  orgel: (
    <>
      <path d="M14 72V56h92v16z" fill={C.karmesin} {...stroke} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const h = [24, 32, 40, 48, 54, 48, 40, 32, 24][i];
        const x = 20 + i * 9.6;
        return (
          <g key={i}>
            <rect x={x} y={56 - h} width="7" height={h} rx="3.5" fill={i % 2 ? C.sandDark : C.sand} {...stroke} strokeWidth={1.2} />
            <path d={`M${x + 1.5} ${56 - h + 8}h4`} {...stroke} strokeWidth={1} />
          </g>
        );
      })}
      <path d="M98 12q6 -4 10 2M100 22q6 -4 10 2" {...stroke} stroke={C.gold} fill="none" />
      <circle cx="96" cy="15" r="1.6" fill={C.gold} />
      <circle cx="98" cy="25" r="1.6" fill={C.gold} />
    </>
  ),
  sterne: (
    <>
      <rect x="6" y="6" width="108" height="68" rx="4" fill={C.night} />
      <path d="M6 70a54 54 0 0 1 108 0" fill="none" stroke={C.gold} strokeWidth={1.2} strokeDasharray="2 3" />
      {[
        [22, 22], [40, 14], [58, 26], [78, 16], [96, 28], [30, 46], [70, 44], [88, 54], [50, 58],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 3}l1 2 2 1-2 1-1 2-1-2-2-1 2-1z`} fill={C.sand} />
      ))}
      <path d="M22 22 40 14 58 26 78 16M30 46 50 58 70 44 88 54" stroke={C.sandDark} strokeWidth={0.8} fill="none" />
      <circle cx="98" cy="54" r="7" fill={C.gold} />
    </>
  ),
  kathedrale: (
    <>
      <path d="M16 72V44l14-10 14 10v28z" fill={C.sandDark} {...stroke} />
      <path d="M24 44q6-12 12 0" fill={C.sand} {...stroke} strokeWidth={1.1} />
      <path d="M44 72V40h48v32z" fill={C.sand} {...stroke} />
      <path d="M58 40a10 10 0 0 1 20 0z" fill={C.sandDark} {...stroke} />
      <path d="M68 30v-6M92 72V20l6-12 6 12v52z" fill={C.sand} {...stroke} />
      <path d="M62 72V58a6 6 0 0 1 12 0v14" fill={C.karmesin} {...stroke} />
      {/* kleiner Astronaut */}
      <g transform="translate(52 56)">
        <circle r="2.6" fill={C.sky} {...stroke} strokeWidth={0.9} />
        <rect x="-2.4" y="2.4" width="4.8" height="5" rx="1.5" fill={C.sky} {...stroke} strokeWidth={0.9} />
      </g>
      <path d="M6 72h108" {...stroke} />
    </>
  ),
  kreuzgang: (
    <>
      <rect x="10" y="20" width="100" height="52" fill={C.sand} {...stroke} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${16 + i * 19} 72V48a8 8 0 0 1 16 0v24`} fill={C.sky} {...stroke} />
      ))}
      <path d="M10 20 60 6l50 14" fill={C.sandDark} {...stroke} />
      <path d="M10 36h100" {...stroke} strokeWidth={1} />
      <circle cx="60" cy="28" r="4" fill={C.karmesin} {...stroke} strokeWidth={1} />
    </>
  ),
  garten: (
    <>
      <path d="M6 66h108v6H6z" fill={C.sandDark} {...stroke} />
      <path d="M6 40h44v26H6z" fill={C.sand} {...stroke} />
      <path d="M6 48h44" {...stroke} strokeWidth={1} />
      <path d="M84 66V42" {...stroke} />
      <circle cx="84" cy="32" r="16" fill="#9DAA6A" {...stroke} />
      <circle cx="64" cy="40" r="10" fill="#B8C07F" {...stroke} />
      <path d="M28 22c-4-6-12-2-8 4l8 8 8-8c4-6-4-10-8-4z" fill={C.karmesin} {...stroke} strokeWidth={1.2} />
      <rect x="58" y="56" width="8" height="7" rx="1.5" fill={C.gold} {...stroke} strokeWidth={1} />
      <path d="M59.5 56v-2.5a2.5 2.5 0 0 1 5 0V56" fill="none" {...stroke} strokeWidth={1} />
    </>
  ),
  bruecke: (
    <>
      <path d="M30 34V18l6-8 6 8v16M52 34V24h20v10M64 24a8 8 0 0 1 16 0" fill={C.sandDark} {...stroke} strokeWidth={1.2} />
      <path d="M86 34V14l4-6 4 6v20" fill={C.sandDark} {...stroke} strokeWidth={1.2} />
      <path d="M4 34h112" {...stroke} strokeWidth={1} />
      <path d="M4 48h112v6H4z" fill={C.sand} {...stroke} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${8 + i * 18} 54v8a7 7 0 0 1 14 0v-8`} fill={C.sand} {...stroke} />
      ))}
      <path d="M4 70q10-4 20 0t20 0 20 0 20 0 20 0 16 0" fill="none" stroke={C.karmesin} strokeWidth={1.4} />
      <circle cx="104" cy="20" r="6" fill={C.gold} />
    </>
  ),
  jugendstil: (
    <>
      <rect x="22" y="6" width="76" height="68" rx="36" fill={C.sky} {...stroke} />
      <path d="M60 6v68M22 44h76" {...stroke} strokeWidth={1} />
      <path d="M60 44C50 34 38 34 30 40M60 44c10-10 22-10 30-4M60 44c-6-12-4-24 0-30 4 6 6 18 0 30" fill="none" {...stroke} />
      <path d="M30 40c4-6 12-8 20-2" fill="#9DAA6A" fillOpacity={0.6} />
      <circle cx="60" cy="24" r="5" fill={C.karmesin} fillOpacity={0.85} />
      <circle cx="40" cy="58" r="5" fill={C.gold} fillOpacity={0.85} />
      <circle cx="80" cy="58" r="5" fill="#5C7FA3" fillOpacity={0.85} />
    </>
  ),
  tuna: (
    <>
      <path d="M48 70c-14 0-18-14-10-22 4-4 2-10 8-14 6-4 14 0 14 8 0 6 6 8 6 14 0 10-8 14-18 14z" fill={C.sandDark} {...stroke} />
      <circle cx="54" cy="52" r="5" fill={C.ink} />
      <path d="M60 38 92 8" {...stroke} strokeWidth={3} />
      <path d="M90 6l6 6" {...stroke} strokeWidth={3} />
      <path d="M92 10c4 8-2 16 2 26M88 14c-2 10 6 16 2 28" fill="none" stroke={C.karmesin} strokeWidth={2} />
      <path d="M96 12c6 6 4 12 10 18" fill="none" stroke={C.gold} strokeWidth={2} />
      <path d="M20 22l3 8M16 30l10-2M28 52h12" {...stroke} strokeWidth={1} />
    </>
  ),
};

export function Illustration({ name, className = '' }: { name: IllustrationKey; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 80"
      className={className}
      aria-hidden="true"
      focusable="false"
      data-illustration={name}
      xmlns="http://www.w3.org/2000/svg"
    >
      {ART[name]}
    </svg>
  );
}
