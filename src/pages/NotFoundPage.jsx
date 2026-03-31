import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'

function NotFoundPage() {
  usePageMeta('404', 'Pagina no encontrada.')

  return (
    <section className="section not-found">
      <div className="container not-found__content">
        <p className="eyebrow">404</p>
        <h1>Esta pagina no existe.</h1>
        <p>Volvamos al inicio para continuar con la inscripcion.</p>
        <Link className="button button--primary" to="/">
          Ir a Home
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage
