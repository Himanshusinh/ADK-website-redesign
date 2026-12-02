'use client';

import clsx from 'clsx';
import { company } from '@/data/site';
import { INDIA_PATH } from './indiaPath';

/** Pin positions projected onto the India path viewBox (0 0 400 480). */
const pins: { name: string; x: number; y: number; hq?: boolean }[] = [
  { name: 'Ahmedabad', x: 67.2, y: 217.2, hq: true },
  { name: 'Surat', x: 70.5, y: 241.3 },
  { name: 'Mumbai', x: 71.1, y: 268.5 },
  { name: 'Nashik', x: 83.0, y: 256.5 },
  { name: 'Pune', x: 83.9, y: 275.7 },
  { name: 'Kolhapur', x: 88.9, y: 299.3 },
  { name: 'Indore', x: 109.9, y: 221.1 },
  { name: 'Bhopal', x: 130.1, y: 214.1 },
  { name: 'Nagpur', x: 151.9, y: 241.6 },
  { name: 'Jaipur', x: 109.0, y: 166.6 },
];

export function IndiaMap({ className }: { className?: string }) {
  const branches = new Set<string>(company.branches);
  const shown = pins.filter((p) => p.hq || branches.has(p.name));

  return (
    <div className={clsx('relative mx-auto w-full max-w-[540px]', className)}>
      <svg viewBox="0 0 400 480" className="h-auto w-full overflow-visible" role="img" aria-label="ADK presence across India">
        <defs>
          <linearGradient id="india-land" x1="12%" y1="0%" x2="88%" y2="100%">
            <stop offset="0%" stopColor="#f0b8bb" />
            <stop offset="42%" stopColor="#cfc9bd" />
            <stop offset="100%" stopColor="#b7b0a4" />
          </linearGradient>
          <filter id="india-soft" x="-12%" y="-8%" width="124%" height="124%">
            <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#111114" floodOpacity="0.12" />
          </filter>
          <radialGradient id="hq-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e1252d" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#e1252d" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="200" cy="250" rx="175" ry="205" fill="#111114" opacity="0.03" />

        <path
          d={INDIA_PATH}
          filter="url(#india-soft)"
          fill="url(#india-land)"
          stroke="#8a8680"
          strokeOpacity="0.55"
          strokeWidth="0.35"
          strokeLinejoin="round"
        />

        {shown.map((p) => (
          <g key={p.name} className="group/pin cursor-default">
            {p.hq && (
              <>
                <circle cx={p.x} cy={p.y} r="24" fill="url(#hq-glow)" />
                <circle cx={p.x} cy={p.y} r="11" fill="none" stroke="#e1252d" strokeWidth="1.3" strokeOpacity="0.45">
                  <animate attributeName="r" values="8;16;8" dur="2.6s" repeatCount="indefinite" />
                  <animate attributeName="stroke-opacity" values="0.55;0;0.55" dur="2.6s" repeatCount="indefinite" />
                </circle>
              </>
            )}
            <circle
              cx={p.x}
              cy={p.y}
              r={p.hq ? 6 : 4}
              fill="#e1252d"
              stroke="#fff"
              strokeWidth={p.hq ? 2.1 : 1.4}
            />
            <g className="pointer-events-none opacity-0 transition-opacity duration-300 group-hover/pin:opacity-100">
              <rect
                x={p.x + 10}
                y={p.y - 14}
                width={(p.hq ? p.name.length + 5 : p.name.length) * 7 + 16}
                height="22"
                rx="3"
                fill="#111114"
              />
              <text
                x={p.x + 18}
                y={p.y + 1}
                fill="#fff"
                fontSize="11"
                fontFamily="var(--font-display), system-ui, sans-serif"
                fontWeight="600"
              >
                {p.hq ? `${p.name} · HQ` : p.name}
              </text>
            </g>
          </g>
        ))}
      </svg>
      <p className="mt-1 text-center text-[11px] text-muted/60">Map data © OpenStreetMap</p>
    </div>
  );
}
