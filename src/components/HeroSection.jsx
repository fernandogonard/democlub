import { Link } from 'react-router-dom'
import { homeStats, whatsappHref } from '../data/siteData'

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container hero-section__grid">
        <div className="hero-section__content">
          <p className="eyebrow">Academia de Futbol Belgrano</p>
          <h1>Formamos jugadores y personas.</h1>
          <p className="hero-section__lead">
            Entrenamiento serio, grupos por etapa y acompanamiento real para que cada jugador crezca con metodo.
          </p>
          <div className="hero-section__actions">
            <Link className="button button--primary" to="/sumate">
              Inscribite ahora
            </Link>
            <a className="button button--secondary" href={whatsappHref} target="_blank" rel="noreferrer">
              Consultar por WhatsApp
            </a>
          </div>
          <div className="hero-section__stats" aria-label="Indicadores de la academia">
            {homeStats.map((item) => (
              <article key={item.label} className="stat-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>

        <div className="hero-panel" aria-hidden="true">
          <div className="hero-panel__card hero-panel__card--large">
            <span>Entrenamientos</span>
            <strong>Tecnica, juego y desarrollo humano</strong>
          </div>
          <div className="hero-panel__row">
            <div className="hero-panel__card">
              <span>Categorias</span>
              <strong>4 niveles formativos</strong>
            </div>
            <div className="hero-panel__card hero-panel__card--accent">
              <span>Ubicacion</span>
              <strong>General Belgrano</strong>
            </div>
          </div>
          <div className="hero-panel__field"></div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
