import type {SchematicKind} from '@/src/data/services';
import {cn} from '@/src/lib/utils';

interface TechnicalSchematicProps {
  kind: SchematicKind;
  title?: string;
  className?: string;
}

export function TechnicalSchematic({kind, title, className}: TechnicalSchematicProps) {
  const labels: Record<SchematicKind, {code: string; heading: string; spec: string}> = {
    'emergency-isolation': {
      code: 'SPEC 01',
      heading: 'Main Riser Isolation & Pressure Relief',
      spec: 'Quarter-turn full-port brass valve · Static test 85 PSI',
    },
    'pipe-manifold': {
      code: 'SPEC 02',
      heading: 'Zoned Copper & PEX-A Manifold Architecture',
      spec: 'Type L copper header · Color-coded hot/cold home-run loops',
    },
    'drain-jetting': {
      code: 'SPEC 05',
      heading: 'Hydro-Jet Scour & CCTV Inspection Profile',
      spec: '360° rear-thrust nozzle · 4,000 PSI commercial line clearing',
    },
    'leak-acoustic': {
      code: 'SPEC 07',
      heading: 'Acoustic & Thermal Non-Invasive Pinpointing',
      spec: 'Multi-sensor grid · Sub-slab moisture & pressure-decay trace',
    },
    'maintenance-audit': {
      code: 'SPEC 09',
      heading: 'Preventative Facility Asset & Valve Matrix',
      spec: 'PRV calibration · Backflow RPZ test · Anode & flush schedule',
    },
  };

  const info = labels[kind];

  return (
    <div
      className={cn(
        'relative flex flex-col justify-between overflow-hidden bg-[#0B1F3A] text-white p-6 select-none',
        className
      )}
    >
      <div className="flex items-center justify-between text-xs font-mono tracking-wide text-[#7DD3FC]">
        <span>{info.code}</span>
        <span>AQUAFLOW TECHNICAL</span>
      </div>

      <div className="my-4 flex items-center justify-center">
        {kind === 'pipe-manifold' && (
          <svg
            viewBox="0 0 360 170"
            className="w-full max-w-[340px] h-auto"
            fill="none"
            aria-label={title || info.heading}
          >
            <rect x="12" y="12" width="336" height="146" rx="4" stroke="#1E3F6E" strokeWidth="1" />
            <line x1="40" y1="52" x2="320" y2="52" stroke="#38BDF8" strokeWidth="4" />
            <line x1="40" y1="108" x2="320" y2="108" stroke="#E2E8F0" strokeWidth="4" />
            {[90, 150, 210, 270].map((x) => (
              <g key={x}>
                <line x1={x} y1="52" x2={x} y2="24" stroke="#38BDF8" strokeWidth="2.5" />
                <circle cx={x} cy="52" r="6" fill="#0B1F3A" stroke="#38BDF8" strokeWidth="2" />
                <line x1={x} y1="108" x2={x} y2="140" stroke="#94A3B8" strokeWidth="2.5" />
                <circle cx={x} cy="108" r="6" fill="#0B1F3A" stroke="#E2E8F0" strokeWidth="2" />
              </g>
            ))}
            <circle cx="52" cy="52" r="9" fill="#0369A1" stroke="#FFFFFF" strokeWidth="1.5" />
            <circle cx="52" cy="108" r="9" fill="#0369A1" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        )}

        {kind === 'drain-jetting' && (
          <svg
            viewBox="0 0 360 170"
            className="w-full max-w-[340px] h-auto"
            fill="none"
            aria-label={title || info.heading}
          >
            <rect x="12" y="12" width="336" height="146" rx="4" stroke="#1E3F6E" strokeWidth="1" />
            <path d="M32 62 H328 M32 108 H328" stroke="#64748B" strokeWidth="2" />
            <line x1="36" y1="85" x2="236" y2="85" stroke="#38BDF8" strokeWidth="3" />
            <polygon points="236,78 256,85 236,92" fill="#38BDF8" />
            <path d="M236 85 L206 67 M236 85 L206 103" stroke="#7DD3FC" strokeWidth="1.75" strokeDasharray="4 3" />
            <path d="M270 68 C286 78, 286 92, 270 102" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 3" />
            <circle cx="298" cy="85" r="12" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="298" cy="85" r="4" fill="#38BDF8" />
          </svg>
        )}

        {kind === 'leak-acoustic' && (
          <svg
            viewBox="0 0 360 170"
            className="w-full max-w-[340px] h-auto"
            fill="none"
            aria-label={title || info.heading}
          >
            <rect x="12" y="12" width="336" height="146" rx="4" stroke="#1E3F6E" strokeWidth="1" />
            <path d="M36 96 H178 V62 H324" stroke="#94A3B8" strokeWidth="3" />
            <circle cx="178" cy="96" r="12" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="178" cy="96" r="24" stroke="#38BDF8" strokeWidth="1.25" strokeDasharray="4 4" />
            <circle cx="178" cy="96" r="38" stroke="#1E3F6E" strokeWidth="1.25" />
            <circle cx="178" cy="96" r="4" fill="#38BDF8" />
            <path d="M108 44 L118 44 L124 32 L132 54 L140 38 L148 44 L158 44" stroke="#7DD3FC" strokeWidth="1.75" />
          </svg>
        )}

        {(kind === 'maintenance-audit' || kind === 'emergency-isolation') && (
          <svg
            viewBox="0 0 360 170"
            className="w-full max-w-[340px] h-auto"
            fill="none"
            aria-label={title || info.heading}
          >
            <rect x="12" y="12" width="336" height="146" rx="4" stroke="#1E3F6E" strokeWidth="1" />
            <rect x="38" y="36" width="84" height="98" rx="3" stroke="#334155" strokeWidth="1.5" />
            <rect x="138" y="36" width="84" height="98" rx="3" stroke="#38BDF8" strokeWidth="1.5" />
            <rect x="238" y="36" width="84" height="98" rx="3" stroke="#334155" strokeWidth="1.5" />
            <circle cx="80" cy="70" r="16" stroke="#94A3B8" strokeWidth="2" />
            <line x1="80" y1="70" x2="90" y2="60" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="180" cy="70" r="16" stroke="#38BDF8" strokeWidth="2" />
            <line x1="180" y1="70" x2="192" y2="62" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="280" cy="70" r="16" stroke="#94A3B8" strokeWidth="2" />
            <line x1="280" y1="70" x2="288" y2="58" stroke="#38BDF8" strokeWidth="2" />
            <line x1="56" y1="108" x2="104" y2="108" stroke="#64748B" strokeWidth="2" />
            <line x1="156" y1="108" x2="204" y2="108" stroke="#38BDF8" strokeWidth="2" />
            <line x1="256" y1="108" x2="304" y2="108" stroke="#64748B" strokeWidth="2" />
          </svg>
        )}
      </div>

      <div>
        <p className="font-display text-sm font-semibold text-white">{title || info.heading}</p>
        <p className="mt-1 text-xs text-slate-300">{info.spec}</p>
      </div>
    </div>
  );
}
