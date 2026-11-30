import { projects } from '../data/site'
import { Link } from '../lib/router'
import useTitle from '../lib/useTitle'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  useTitle('Projetos')

  return (
    <div className="container">
      <h1 className="display page-title">Projetos</h1>

      <ul className="entries">
        {projects.map((project) => (
          <li key={project.slug} className="entry">
            <ProjectCard project={project} wide decorative />

            <div className="entry__body">
              <h2 className="h2">
                <Link to={`/projetos/${project.slug}`} className="entry__link">
                  {project.title}
                </Link>
              </h2>
              <p className="entry__summary">{project.summary}</p>
              <p className="entry__context">{project.context}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
