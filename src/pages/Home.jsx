import { LuArrowRight } from 'react-icons/lu'
import { home, projects } from '../data/site'
import { Link } from '../lib/router'
import useTitle from '../lib/useTitle'
import RichText, { KeepHyphens } from '../components/RichText'
import ProjectCard from '../components/ProjectCard'
import StackArt from '../components/StackArt'

const featured = projects.filter((project) => project.personal)

export default function Home() {
  useTitle(null)

  return (
    <div className="container">
      <section className="intro">
        <p className="eyebrow">{home.greeting}</p>
        <h1 className="display intro__title">
          <KeepHyphens text={home.headline} />
        </h1>
        <div className="intro__body">
          <p className="lead intro__lead">
            <RichText parts={home.intro} />
          </p>
          <StackArt className="intro__art" />
        </div>
      </section>

      <section className="featured" aria-labelledby="projetos-titulo">
        <h2 className="h2" id="projetos-titulo">
          Projetos
        </h2>

        <ul className="cards">
          {featured.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        <p className="featured__more">
          <Link to="/projetos" className="more-link">
            Ver todos os projetos <LuArrowRight aria-hidden="true" />
          </Link>
        </p>
      </section>
    </div>
  )
}
