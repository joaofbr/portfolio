import { useEffect, useRef } from 'react'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { projects } from './data/site'
import { usePath } from './lib/router'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Project from './pages/Project'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function pageFor(path) {
  if (path === '/') return <Home />
  if (path === '/projetos') return <Projects />
  if (path === '/sobre') return <About />
  if (path === '/contato') return <Contact />

  const slug = path.match(/^\/projetos\/([\w-]+)$/)?.[1]
  const project = projects.find((item) => item.slug === slug)
  if (project) return <Project project={project} />

  return <NotFound />
}

export default function App() {
  const path = usePath()
  const previousPath = useRef(path)

  useEffect(() => {
    if (previousPath.current === path) return
    previousPath.current = path

    window.scrollTo({ top: 0, behavior: 'instant' })
    const title = document.querySelector('main h1')
    if (title) {
      title.setAttribute('tabindex', '-1')
      title.focus({ preventScroll: true })
    }
  }, [path])

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>

        <Header path={path} />

        <main id="conteudo" key={path} className="page">
          {pageFor(path)}
        </main>

        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
