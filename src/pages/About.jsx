import { about } from '../data/site'
import useTitle from '../lib/useTitle'
import RichText from '../components/RichText'
import SunRays from '../components/SunRays'

export default function About() {
  useTitle('Sobre')

  return (
    <div className="container about">
      <h1 className="display about__title">{about.title}</h1>

      <div className="about__intro">
        <div className="about__figure">
          <img
            className="about__photo"
            src={about.photo.src}
            alt={about.photo.alt}
            width={about.photo.width}
            height={about.photo.height}
          />
          <SunRays />
        </div>
        <div className="lead about__lead">
          {about.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="narrow about__body">
        <section className="about__section" aria-labelledby="trabalho">
          <h2 className="h2" id="trabalho">
            Trabalho
          </h2>
          {about.work.map((parts, index) => (
            <p key={index}>
              <RichText parts={parts} />
            </p>
          ))}
          <Rows items={about.roles} />
        </section>

        <section className="about__section" aria-labelledby="formacao">
          <h2 className="h2" id="formacao">
            Formação
          </h2>
          <Rows items={about.education} />
        </section>

        <section className="about__section" aria-labelledby="ferramentas">
          <h2 className="h2" id="ferramentas">
            Ferramentas
          </h2>
          {about.tools.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <p className="about__outro">
          <RichText parts={about.outro} />
        </p>
      </div>
    </div>
  )
}

function Rows({ items }) {
  return (
    <ul className="rows">
      {items.map((item) => (
        <li key={item.title}>
          <span>{item.title}</span>
          <span className="rows__when">{item.when}</span>
        </li>
      ))}
    </ul>
  )
}
