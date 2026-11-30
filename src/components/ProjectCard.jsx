import { Link } from '../lib/router'
import CardMotif from './CardMotif'
import PhoneMock from './PhoneMock'

export default function ProjectCard({ project, wide = false, decorative = false }) {
  const cover = project.gallery[0]

  return (
    <Link
      to={`/projetos/${project.slug}`}
      className={`card${wide ? ' card--wide' : ''}`}
      style={{ '--card': project.color }}
      aria-hidden={decorative || undefined}
      tabIndex={decorative ? -1 : undefined}
    >
      <CardMotif slug={project.slug} />
      {!decorative && <h3 className="card__title">{project.title}</h3>}
      {cover ? (
        <img
          className="card__shot"
          src={cover.src}
          alt=""
          width={cover.width}
          height={cover.height}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <PhoneMock className="card__phone" />
      )}
    </Link>
  )
}
