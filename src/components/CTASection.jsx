import { Link } from 'react-router-dom'
import { whatsappHref } from '../data/siteData'

function CTASection({ title, description, primaryLabel = 'Inscribite ahora' }) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div>
          <p className="eyebrow">Vacantes limitadas</p>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="cta-band__actions">
          <Link className="button button--primary" to="/sumate">
            {primaryLabel}
          </Link>
          <a className="button button--secondary" href={whatsappHref} target="_blank" rel="noreferrer">
            Hablar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

export default CTASection
