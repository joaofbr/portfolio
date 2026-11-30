export default function PhoneMock({ className = '' }) {
  return (
    <svg className={`phone-mock ${className}`} viewBox="0 0 400 300" aria-hidden="true" focusable="false">
      <g className="phone-mock__phone">
        <rect x="200" y="10" width="150" height="330" rx="26" className="pm-frame" />
        <rect x="208" y="18" width="134" height="322" rx="20" className="pm-screen" />
        <rect x="255" y="26" width="40" height="9" rx="4.5" className="pm-frame" />

        <rect x="220" y="50" width="60" height="8" rx="4" className="pm-line" />
        <circle cx="326" cy="54" r="7" className="pm-soft" />

        <rect x="220" y="72" width="52" height="40" rx="8" className="pm-card" />
        <rect x="228" y="82" width="24" height="5" rx="2.5" className="pm-soft" />
        <rect x="228" y="94" width="30" height="9" rx="3" className="pm-accent" />
        <rect x="278" y="72" width="52" height="40" rx="8" className="pm-card" />
        <rect x="286" y="82" width="24" height="5" rx="2.5" className="pm-soft" />
        <rect x="286" y="94" width="22" height="9" rx="3" className="pm-accent" />

        <rect x="220" y="120" width="110" height="72" rx="8" className="pm-card" />
        <rect x="232" y="152" width="12" height="30" rx="3" className="pm-accent-soft" />
        <rect x="252" y="138" width="12" height="44" rx="3" className="pm-accent" />
        <rect x="272" y="160" width="12" height="22" rx="3" className="pm-accent-soft" />
        <rect x="292" y="132" width="12" height="50" rx="3" className="pm-accent" />
        <rect x="312" y="146" width="12" height="36" rx="3" className="pm-accent-soft" />

        <rect x="220" y="200" width="110" height="26" rx="7" className="pm-card" />
        <circle cx="234" cy="213" r="6" className="pm-soft" />
        <rect x="246" y="210" width="60" height="6" rx="3" className="pm-line" />
        <rect x="220" y="232" width="110" height="26" rx="7" className="pm-card" />
        <circle cx="234" cy="245" r="6" className="pm-soft" />
        <rect x="246" y="242" width="46" height="6" rx="3" className="pm-line" />
        <rect x="220" y="264" width="110" height="26" rx="7" className="pm-card" />
        <circle cx="234" cy="277" r="6" className="pm-soft" />
        <rect x="246" y="274" width="54" height="6" rx="3" className="pm-line" />
      </g>

      <g className="phone-mock__toast">
        <rect x="96" y="70" width="150" height="46" rx="12" className="pm-toast" />
        <rect x="106" y="80" width="26" height="26" rx="7" className="pm-accent" />
        <rect x="140" y="84" width="70" height="6" rx="3" className="pm-line" />
        <rect x="140" y="96" width="92" height="6" rx="3" className="pm-soft" />
      </g>
    </svg>
  )
}
