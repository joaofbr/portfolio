import { LuArrowRight } from 'react-icons/lu'
import { Link } from '../lib/router'
import useTitle from '../lib/useTitle'

export default function NotFound() {
  useTitle('Página não encontrada')

  return (
    <div className="container">
      <h1 className="display page-title">Essa página não existe.</h1>
      <Link to="/" className="more-link">
        Voltar ao início <LuArrowRight aria-hidden="true" />
      </Link>
    </div>
  )
}
