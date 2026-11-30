import { LuArrowLeft, LuArrowRight } from 'react-icons/lu'
import { projects } from '../data/site'
import { Link } from '../lib/router'
import useTitle from '../lib/useTitle'
import ExternalLink from '../components/ui/ExternalLink'
import { Shot, useLightbox } from '../components/Shots'
import CardMotif from '../components/CardMotif'
import PhoneMock from '../components/PhoneMock'

export default function Project({ project }) {
  useTitle(project.title)
  const [openShot, lightbox] = useLightbox(project.gallery, project.title)
  const [main, ...rest] = project.gallery

  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="container project">
      <Link to="/projetos" className="back-link">
        <LuArrowLeft aria-hidden="true" /> Projetos
      </Link>

      <h1 className="display project__title">{project.title}</h1>
      <p className="lead project__lead">{project.description}</p>

      {project.links.length > 0 && (
        <ul className="project__links">
          {project.links.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href} className="project__link">
                {link.label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      )}

      {main ? (
        <Shot item={main} onOpen={() => openShot(0)} className="project__hero" />
      ) : (
        <div
          className="card card--wide project__hero project__art"
          style={{ '--card': project.color }}
          aria-hidden="true"
        >
          <CardMotif slug={project.slug} />
          <PhoneMock className="card__phone" />
        </div>
      )}

      <div className="narrow project__body">
        <ul className="points">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        {project.result && <p className="project__result">{project.result}</p>}

        <p className="project__tech">Feito com {project.tech.join(', ')}.</p>
        {project.note && <p className="project__note">{project.note}</p>}
      </div>

      {rest.length > 0 && (
        <div className="project__more">
          {rest.map((item, position) => (
            <Shot key={item.src} item={item} onOpen={() => openShot(position + 1)} />
          ))}
        </div>
      )}

      <nav className="project__next" aria-label="Próximo projeto">
        <Link to={`/projetos/${next.slug}`} className="next-link">
          <span className="next-link__label">Próximo projeto</span>
          <span className="next-link__title">
            {next.title} <LuArrowRight aria-hidden="true" />
          </span>
        </Link>
      </nav>

      {lightbox}
    </article>
  )
}
