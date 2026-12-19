import { type ReactNode, useId } from 'react';

const EDUCATIONAL_BOUNDARY =
  'Educational illustration only. It does not represent your anatomy or recommend a treatment.';

type IllustrationCanvasProps = {
  title: string;
  description: string;
  mobileItems: readonly string[];
  children: (ids: { arrow: string }) => ReactNode;
};

function IllustrationCanvas({
  title,
  description,
  mobileItems,
  children,
}: IllustrationCanvasProps) {
  const id = useId();
  const descriptionId = `${id}-description`;
  const arrowId = `${id}-arrow`;

  return (
    <figure className="clinical-illustration-reveal border-gold-400/20 bg-dark-950/80 overflow-hidden rounded-3xl border shadow-2xl shadow-black/20">
      <div className="p-5 sm:p-7 md:hidden">
        <p className="text-gold-300 text-xs font-semibold tracking-[0.18em] uppercase">
          Patient illustration
        </p>
        <h3 className="mt-3 font-serif text-2xl text-white">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
        <ul className="mt-5 grid gap-2">
          {mobileItems.map((item) => (
            <li
              key={item}
              className="border-gold-400/20 bg-gold-400/[0.04] rounded-xl border px-4 py-3 text-sm font-medium text-slate-100"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
      <svg
        className="hidden h-auto w-full md:block"
        viewBox="0 0 960 560"
        role="img"
        aria-label={title}
        aria-describedby={descriptionId}
        preserveAspectRatio="xMidYMid meet"
      >
        <desc id={descriptionId}>{description}</desc>
        <defs>
          <marker
            id={arrowId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#d4af37" />
          </marker>
        </defs>
        <rect width="960" height="560" fill="#07090c" />
        <circle cx="800" cy="62" r="180" fill="#d4af37" fillOpacity="0.035" />
        <circle cx="112" cy="520" r="220" fill="#d4af37" fillOpacity="0.025" />
        {children({ arrow: `url(#${arrowId})` })}
      </svg>
      <figcaption className="bg-dark-900/90 border-t border-white/10 px-5 py-4 text-sm leading-6 text-slate-300 sm:px-7">
        {EDUCATIONAL_BOUNDARY}
      </figcaption>
    </figure>
  );
}

const panelFill = '#0d1117';
const panelStroke = '#d4af37';
const gold = '#d4af37';
const white = '#f8fafc';
const muted = '#a8b0bd';

export function FullMouthFullArchIllustration() {
  return (
    <IllustrationCanvas
      title="Full mouth and full arch planning"
      description="A neutral comparison between a combined preserve, restore and replace plan and a complete-arch replacement option. The appropriate scope is individual."
      mobileItems={[
        'Preserve suitable teeth when appropriate',
        'Restore damaged teeth when appropriate',
        'Replace missing teeth through individual options',
        'Assess complete-arch replacement as a separate decision',
      ]}
    >
      {() => (
        <>
          <text x="480" y="58" fill={gold} fontSize="18" textAnchor="middle" letterSpacing="3">
            DIFFERENT PLANNING SCOPES
          </text>
          <text
            x="480"
            y="94"
            fill={white}
            fontSize="30"
            textAnchor="middle"
            fontFamily="Georgia, serif"
          >
            Full Mouth and Full Arch
          </text>

          <rect
            x="55"
            y="130"
            width="400"
            height="340"
            rx="28"
            fill={panelFill}
            stroke={panelStroke}
            strokeOpacity="0.28"
          />
          <text
            x="255"
            y="174"
            fill={white}
            fontSize="24"
            textAnchor="middle"
            fontFamily="Georgia, serif"
          >
            Full Mouth Planning
          </text>
          <text x="255" y="204" fill={muted} fontSize="15" textAnchor="middle">
            A combined plan may use different pathways
          </text>

          <path
            d="M 116 290 Q 255 198 394 290"
            fill="none"
            stroke={gold}
            strokeOpacity="0.5"
            strokeWidth="3"
          />
          <rect
            x="112"
            y="267"
            width="70"
            height="78"
            rx="25"
            fill="#121821"
            stroke={gold}
            strokeWidth="2"
          />
          <rect
            x="191"
            y="235"
            width="70"
            height="92"
            rx="25"
            fill="#121821"
            stroke={gold}
            strokeOpacity="0.55"
            strokeWidth="2"
          />
          <rect
            x="270"
            y="236"
            width="70"
            height="92"
            rx="25"
            fill="#121821"
            stroke={gold}
            strokeOpacity="0.55"
            strokeWidth="2"
          />
          <rect
            x="349"
            y="267"
            width="48"
            height="78"
            rx="22"
            fill="none"
            stroke={gold}
            strokeDasharray="7 7"
            strokeWidth="2"
          />
          <text x="147" y="382" fill={white} fontSize="16" textAnchor="middle">
            Preserve
          </text>
          <text x="226" y="382" fill={white} fontSize="16" textAnchor="middle">
            Restore
          </text>
          <text x="305" y="382" fill={white} fontSize="16" textAnchor="middle">
            Rebuild
          </text>
          <text x="373" y="382" fill={white} fontSize="16" textAnchor="middle">
            Replace
          </text>
          <text x="255" y="430" fill={muted} fontSize="15" textAnchor="middle">
            Suitable teeth may remain part of the plan
          </text>

          <rect
            x="505"
            y="130"
            width="400"
            height="340"
            rx="28"
            fill={panelFill}
            stroke={panelStroke}
            strokeOpacity="0.28"
          />
          <text
            x="705"
            y="174"
            fill={white}
            fontSize="24"
            textAnchor="middle"
            fontFamily="Georgia, serif"
          >
            Full Arch Planning
          </text>
          <text x="705" y="204" fill={muted} fontSize="15" textAnchor="middle">
            A complete-arch option is assessed separately
          </text>

          <path
            d="M 570 292 Q 705 205 840 292 Q 820 360 705 380 Q 590 360 570 292 Z"
            fill="#121821"
            stroke={gold}
            strokeWidth="3"
          />
          <path
            d="M 596 292 Q 705 235 814 292"
            fill="none"
            stroke="#f8fafc"
            strokeOpacity="0.62"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <path
            d="M 606 324 Q 705 374 804 324"
            fill="none"
            stroke={gold}
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeDasharray="8 8"
          />
          <text x="705" y="421" fill={muted} fontSize="15" textAnchor="middle">
            Design and support are case specific
          </text>
        </>
      )}
    </IllustrationCanvas>
  );
}

export function PreserveRestoreReplaceIllustration() {
  const panels = [
    {
      x: 60,
      label: 'Preserve',
      detail: 'Suitable teeth',
      path: 'M 154 213 C 130 230 127 280 141 315 C 151 341 157 372 174 372 C 191 372 197 341 207 315 C 221 280 218 230 194 213 C 182 204 166 204 154 213 Z',
    },
    {
      x: 340,
      label: 'Restore',
      detail: 'Damaged teeth',
      path: 'M 434 213 C 410 230 407 280 421 315 C 431 341 437 372 454 372 C 471 372 477 341 487 315 C 501 280 498 230 474 213 C 462 204 446 204 434 213 Z',
    },
    {
      x: 620,
      label: 'Replace',
      detail: 'Missing spaces',
      path: 'M 714 213 C 690 230 687 280 701 315 C 711 341 717 372 734 372 C 751 372 757 341 767 315 C 781 280 778 230 754 213 C 742 204 726 204 714 213 Z',
    },
  ];

  return (
    <IllustrationCanvas
      title="Preserve restore replace"
      description="Three possible components of a combined full-mouth plan: preserving suitable teeth, restoring damaged teeth and replacing missing spaces."
      mobileItems={['Preserve suitable teeth', 'Restore damaged teeth', 'Replace missing spaces']}
    >
      {({ arrow }) => (
        <>
          <text x="480" y="58" fill={gold} fontSize="18" textAnchor="middle" letterSpacing="3">
            POSSIBLE PLAN COMPONENTS
          </text>
          <text
            x="480"
            y="94"
            fill={white}
            fontSize="30"
            textAnchor="middle"
            fontFamily="Georgia, serif"
          >
            Preserve Restore Replace
          </text>
          {panels.map((panel, index) => (
            <g key={panel.label}>
              <rect
                x={panel.x}
                y="135"
                width="260"
                height="330"
                rx="26"
                fill={panelFill}
                stroke={panelStroke}
                strokeOpacity="0.28"
              />
              <circle cx={panel.x + 130} cy="285" r="86" fill={gold} fillOpacity="0.05" />
              {index === 2 ? (
                <path
                  d={panel.path}
                  fill="none"
                  stroke={gold}
                  strokeWidth="3"
                  strokeDasharray="8 8"
                />
              ) : (
                <path d={panel.path} fill="#141a22" stroke={gold} strokeWidth="3" />
              )}
              {index === 1 && (
                <path
                  d="M 430 243 Q 454 227 478 243"
                  fill="none"
                  stroke={white}
                  strokeOpacity="0.7"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              )}
              {index === 2 && (
                <path d="M 688 287 H 780" stroke={gold} strokeWidth="2" markerEnd={arrow} />
              )}
              <text
                x={panel.x + 130}
                y="407"
                fill={white}
                fontSize="23"
                textAnchor="middle"
                fontFamily="Georgia, serif"
              >
                {panel.label}
              </text>
              <text x={panel.x + 130} y="438" fill={muted} fontSize="15" textAnchor="middle">
                {panel.detail}
              </text>
            </g>
          ))}
        </>
      )}
    </IllustrationCanvas>
  );
}

export function WholeMouthPlanningMap() {
  const items = [
    { x: 48, y: 138, label: 'Remaining teeth' },
    { x: 48, y: 234, label: 'Missing teeth' },
    { x: 48, y: 330, label: 'Gums' },
    { x: 370, y: 118, label: 'Bone' },
    { x: 370, y: 378, label: 'Bite' },
    { x: 712, y: 138, label: 'Smile' },
    { x: 712, y: 234, label: 'Health history' },
    { x: 712, y: 330, label: 'Hygiene' },
    { x: 370, y: 468, label: 'Maintenance' },
  ];

  return (
    <IllustrationCanvas
      title="Whole mouth planning map"
      description="A planning map showing the clinical and practical areas considered together before discussing full-mouth rehabilitation options."
      mobileItems={items.map((item) => item.label)}
    >
      {() => (
        <>
          <text x="480" y="56" fill={gold} fontSize="18" textAnchor="middle" letterSpacing="3">
            ONE CONNECTED ASSESSMENT
          </text>
          <text
            x="480"
            y="92"
            fill={white}
            fontSize="30"
            textAnchor="middle"
            fontFamily="Georgia, serif"
          >
            Whole Mouth Planning Map
          </text>

          {items.map((item) => {
            const centerX = item.x + 100;
            const centerY = item.y + 32;
            return (
              <g key={item.label}>
                <line
                  x1="480"
                  y1="294"
                  x2={centerX}
                  y2={centerY}
                  stroke={gold}
                  strokeOpacity="0.24"
                  strokeWidth="2"
                />
                <rect
                  x={item.x}
                  y={item.y}
                  width="200"
                  height="64"
                  rx="18"
                  fill={panelFill}
                  stroke={panelStroke}
                  strokeOpacity="0.3"
                />
                <text x={centerX} y={centerY + 6} fill={white} fontSize="16" textAnchor="middle">
                  {item.label}
                </text>
              </g>
            );
          })}

          <circle cx="480" cy="294" r="110" fill="#10151d" stroke={gold} strokeWidth="3" />
          <circle
            cx="480"
            cy="294"
            r="88"
            fill="none"
            stroke={gold}
            strokeOpacity="0.28"
            strokeWidth="2"
          />
          <text
            x="480"
            y="284"
            fill={white}
            fontSize="24"
            textAnchor="middle"
            fontFamily="Georgia, serif"
          >
            Whole Mouth
          </text>
          <text x="480" y="316" fill={gold} fontSize="20" textAnchor="middle">
            Plan
          </text>
          <text x="480" y="344" fill={muted} fontSize="13" textAnchor="middle">
            considered together
          </text>
        </>
      )}
    </IllustrationCanvas>
  );
}

export function FullArchLayersIllustration() {
  const layers = [
    {
      y: 130,
      label: 'Replacement teeth',
      detail: 'Shape and appearance are planned',
      height: 60,
      opacity: 0.55,
    },
    {
      y: 208,
      label: 'Prosthetic connection',
      detail: 'Connects the restoration and support',
      height: 54,
      opacity: 0.4,
    },
    {
      y: 280,
      label: 'Implants planned individually',
      detail: 'Number and position vary by anatomy and design',
      height: 60,
      opacity: 0.7,
    },
    {
      y: 358,
      label: 'Gums',
      detail: 'Health and cleaning access are assessed',
      height: 52,
      opacity: 0.36,
    },
    {
      y: 428,
      label: 'Jawbone',
      detail: 'Volume and shape require diagnostics',
      height: 66,
      opacity: 0.24,
    },
  ];

  return (
    <IllustrationCanvas
      title="Full arch layers"
      description="An abstract layer diagram naming replacement teeth, the prosthetic connection, individually planned implant support, gums and jawbone without suggesting a mandatory implant number."
      mobileItems={layers.map((layer) => layer.label)}
    >
      {({ arrow }) => (
        <>
          <text x="480" y="56" fill={gold} fontSize="18" textAnchor="middle" letterSpacing="3">
            COMPONENTS ASSESSED TOGETHER
          </text>
          <text
            x="480"
            y="94"
            fill={white}
            fontSize="30"
            textAnchor="middle"
            fontFamily="Georgia, serif"
          >
            Full Arch Layers
          </text>

          {layers.map((layer, index) => (
            <g key={layer.label}>
              <rect
                x="104"
                y={layer.y}
                width="752"
                height={layer.height}
                rx="18"
                fill={index === 2 ? '#121923' : panelFill}
                stroke={panelStroke}
                strokeOpacity={layer.opacity}
                strokeWidth={index === 2 ? 2.5 : 1.5}
              />
              <text
                x="138"
                y={layer.y + layer.height / 2 + 6}
                fill={index === 2 ? gold : white}
                fontSize="18"
                fontWeight="600"
              >
                {layer.label}
              </text>
              <text
                x="822"
                y={layer.y + layer.height / 2 + 5}
                fill={muted}
                fontSize="14"
                textAnchor="end"
              >
                {layer.detail}
              </text>
              {index < layers.length - 1 && (
                <line
                  x1="480"
                  y1={layer.y + layer.height + 5}
                  x2="480"
                  y2={layers[index + 1].y - 8}
                  stroke={gold}
                  strokeOpacity="0.45"
                  strokeWidth="2"
                  markerEnd={arrow}
                />
              )}
            </g>
          ))}
        </>
      )}
    </IllustrationCanvas>
  );
}

export function PatientStagesIllustration() {
  const stages = [
    { x: 54, y: 150, number: '01', first: 'Existing', second: 'records' },
    { x: 275, y: 150, number: '02', first: 'Cairo', second: 'examination' },
    { x: 496, y: 150, number: '03', first: 'Appropriate', second: 'diagnostics' },
    { x: 717, y: 150, number: '04', first: 'Agreed', second: 'stages' },
    { x: 164, y: 350, number: '05', first: 'Healing', second: 'review' },
    { x: 385, y: 350, number: '06', first: 'Final', second: 'restoration' },
    { x: 606, y: 350, number: '07', first: 'Ongoing', second: 'maintenance' },
  ];

  return (
    <IllustrationCanvas
      title="Possible patient stages"
      description="A possible international-patient pathway from sharing existing records through an in-person Cairo examination, appropriate diagnostics, agreed stages, healing review, final restoration and maintenance."
      mobileItems={stages.map((stage) => `${stage.first} ${stage.second}`)}
    >
      {({ arrow }) => (
        <>
          <text x="480" y="56" fill={gold} fontSize="18" textAnchor="middle" letterSpacing="3">
            A CASE SPECIFIC PATHWAY
          </text>
          <text
            x="480"
            y="94"
            fill={white}
            fontSize="30"
            textAnchor="middle"
            fontFamily="Georgia, serif"
          >
            Possible Patient Stages
          </text>

          <path
            d="M 242 217 H 270"
            stroke={gold}
            strokeOpacity="0.6"
            strokeWidth="2"
            markerEnd={arrow}
          />
          <path
            d="M 463 217 H 491"
            stroke={gold}
            strokeOpacity="0.6"
            strokeWidth="2"
            markerEnd={arrow}
          />
          <path
            d="M 684 217 H 712"
            stroke={gold}
            strokeOpacity="0.6"
            strokeWidth="2"
            markerEnd={arrow}
          />
          <path
            d="M 811 286 C 811 325 762 327 762 346"
            fill="none"
            stroke={gold}
            strokeOpacity="0.6"
            strokeWidth="2"
            markerEnd={arrow}
          />
          <path
            d="M 352 417 H 380"
            stroke={gold}
            strokeOpacity="0.6"
            strokeWidth="2"
            markerEnd={arrow}
          />
          <path
            d="M 573 417 H 601"
            stroke={gold}
            strokeOpacity="0.6"
            strokeWidth="2"
            markerEnd={arrow}
          />

          {stages.map((stage) => (
            <g key={stage.number}>
              <rect
                x={stage.x}
                y={stage.y}
                width="188"
                height="136"
                rx="24"
                fill={panelFill}
                stroke={panelStroke}
                strokeOpacity="0.34"
              />
              <text x={stage.x + 24} y={stage.y + 34} fill={gold} fontSize="14" letterSpacing="2">
                {stage.number}
              </text>
              <text
                x={stage.x + 94}
                y={stage.y + 76}
                fill={white}
                fontSize="18"
                textAnchor="middle"
                fontFamily="Georgia, serif"
              >
                {stage.first}
              </text>
              <text
                x={stage.x + 94}
                y={stage.y + 103}
                fill={white}
                fontSize="18"
                textAnchor="middle"
                fontFamily="Georgia, serif"
              >
                {stage.second}
              </text>
            </g>
          ))}
        </>
      )}
    </IllustrationCanvas>
  );
}

export const PossiblePatientStagesIllustration = PatientStagesIllustration;
