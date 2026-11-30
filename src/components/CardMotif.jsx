const MOTIFS = {
  poupi: (
    <>
      <circle cx="118" cy="82" r="64" />
      <circle cx="118" cy="82" r="48" />
      <circle cx="38" cy="150" r="34" />
      <circle cx="38" cy="150" r="24" />
      <circle cx="168" cy="172" r="18" />
      <circle cx="168" cy="172" r="11" />
    </>
  ),
  ciclomed: (
    <>
      <circle cx="100" cy="100" r="82" pathLength="100" strokeDasharray="14 2.67" />
      <circle cx="100" cy="100" r="62" pathLength="100" strokeDasharray="0 3.33" className="motif__dots" />
      <circle cx="100" cy="100" r="42" />
    </>
  ),
  sift: (
    <>
      <path d="M10 40 H190" />
      <path d="M28 64 H172" />
      <path d="M46 88 H154" />
      <path d="M64 112 H136" />
      <path d="M82 136 H118" />
      <circle cx="100" cy="164" r="7" className="motif__fill" />
    </>
  ),
  'egd-portal-mobile': (
    <>
      <rect x="20" y="40" width="44" height="44" rx="12" />
      <rect x="78" y="40" width="44" height="44" rx="12" />
      <rect x="136" y="40" width="44" height="44" rx="12" />
      <rect x="20" y="98" width="44" height="44" rx="12" />
      <rect x="78" y="98" width="44" height="44" rx="12" />
      <rect x="136" y="98" width="44" height="44" rx="12" />
      <rect x="20" y="156" width="44" height="44" rx="12" />
      <rect x="78" y="156" width="44" height="44" rx="12" />
    </>
  ),
}

export default function CardMotif({ slug }) {
  const motif = MOTIFS[slug]
  if (!motif) return null

  return (
    <svg className={`motif motif--${slug}`} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      {motif}
    </svg>
  )
}
