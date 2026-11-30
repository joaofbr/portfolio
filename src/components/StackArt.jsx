import { useReducedMotion } from 'motion/react'

const WIRES = [
  { id: 'fio-banco-api', d: 'M108 146 C 140 146, 146 149, 176 149', dur: 2.4, begin: 0.9 },
  { id: 'fio-api-web', d: 'M248 149 C 268 149, 270 120, 292 120', dur: 1.6, begin: 2.2 },
  { id: 'fio-api-app', d: 'M248 149 C 274 149, 272 196, 300 196 H 410', dur: 2.2, begin: 2.6 },
]

export default function StackArt({ className = '' }) {
  const reduceMotion = useReducedMotion()

  return (
    <svg className={`art ${className}`} viewBox="8 48 460 176" aria-hidden="true" focusable="false">
      {WIRES.map((wire) => (
        <path key={wire.id} id={wire.id} d={wire.d} className="art__wire" />
      ))}

      <g className="art__part" style={{ '--i': 0 }}>
        <ellipse cx="62" cy="96" rx="46" ry="15" />
        <path d="M16 96 V196 A46 15 0 0 0 108 196 V96" />
        <path d="M16 129 A46 15 0 0 0 108 129" />
        <path d="M16 162 A46 15 0 0 0 108 162" />
      </g>

      <g className="art__part" style={{ '--i': 1 }}>
        <rect x="176" y="124" width="72" height="50" rx="10" />
        <path d="M203 138 C 197 138, 199 149, 195 149 C 199 149, 197 160, 203 160" />
        <path d="M221 138 C 227 138, 225 149, 229 149 C 225 149, 227 160, 221 160" />
      </g>

      <g className="art__part" style={{ '--i': 2 }}>
        <rect x="292" y="56" width="148" height="104" rx="8" />
        <path d="M292 74 H440" />
        <circle cx="304" cy="65" r="2.5" />
        <circle cx="314" cy="65" r="2.5" />
        <circle cx="324" cy="65" r="2.5" />
        <path d="M300 146 H372" />
        <rect x="304" y="120" width="10" height="26" rx="2" />
        <rect x="322" y="104" width="10" height="42" rx="2" />
        <rect x="340" y="128" width="10" height="18" rx="2" />
        <rect x="358" y="94" width="10" height="52" rx="2" />
        <path d="M384 92 H428 M384 104 H418 M384 116 H424" />
      </g>

      <g className="art__part" style={{ '--i': 3 }}>
        <rect x="410" y="120" width="50" height="96" rx="9" className="art__solid" />
        <path d="M428 128 H442" />
        <path d="M419 146 H451 M419 156 H443" />
        <rect x="419" y="168" width="32" height="26" rx="3" />
      </g>

      {!reduceMotion &&
        WIRES.map((wire) => (
          <circle key={wire.id} r="4" className="art__packet" opacity="0">
            <animateMotion dur={`${wire.dur}s`} begin={`${wire.begin}s`} repeatCount="indefinite">
              <mpath href={`#${wire.id}`} />
            </animateMotion>
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.15;0.85;1"
              dur={`${wire.dur}s`}
              begin={`${wire.begin}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
    </svg>
  )
}
