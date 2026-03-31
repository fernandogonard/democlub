import PageBanner from '../components/PageBanner.jsx'
import CTASection from '../components/CTASection.jsx'
import usePageMeta from '../hooks/usePageMeta'
import { academyValues, facilities } from '../data/siteData'

function AcademyPage() {
  usePageMeta(
    'La Academia',
    'Historia, mision, valores e instalaciones de la Academia de Futbol Belgrano.',
  )

  return (
    <>
      <PageBanner
        eyebrow="La Academia"
        title="Un proyecto deportivo con base humana"
        description="Trabajamos para que cada jugador evolucione en lo tecnico, lo fisico y lo personal, dentro de una estructura clara y profesional."
      />

      <section className="section">
        <div className="container grid grid--two">
          <article className="info-card">
            <h3>Historia</h3>
            <p>
              Academia de Futbol Belgrano nace en General Belgrano con una idea concreta: ofrecer un
              entorno serio para el desarrollo integral de ninos y jovenes, combinando metodologias
              modernas con cercania familiar.
            </p>
          </article>

          <article className="info-card">
            <h3>Mision y vision</h3>
            <p>
              Mision: formar jugadores y personas con criterio. Vision: ser referencia regional en
              formacion infanto juvenil y en procesos competitivos sostenibles.
            </p>
          </article>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container split-section">
          <article className="info-card">
            <h3>Valores</h3>
            <ul className="plain-list">
              {academyValues.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
          </article>

          <article className="info-card">
            <h3>Instalaciones</h3>
            <ul className="plain-list">
              {facilities.map((facility) => (
                <li key={facility}>{facility}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <CTASection
        title="Conoce el club desde adentro"
        description="Coordinamos una visita para familias y jugadores que quieran ver entrenamientos e instalaciones."
        primaryLabel="Quiero visitar la academia"
      />
    </>
  )
}

export default AcademyPage
