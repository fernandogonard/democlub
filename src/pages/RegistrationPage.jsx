import PageBanner from '../components/PageBanner.jsx'
import RegistrationForm from '../components/RegistrationForm.jsx'
import CTASection from '../components/CTASection.jsx'
import usePageMeta from '../hooks/usePageMeta'
import { pricing } from '../data/siteData'

function RegistrationPage() {
  usePageMeta('Inscripciones', 'Inscripciones, cuota mensual, beneficios y promociones vigentes.')

  return (
    <>
      <PageBanner
        eyebrow="Inscripciones"
        title="Sumate con un proceso claro"
        description="Esta pagina combina precio, propuesta de valor y formulario para maximizar conversion."
      />

      <section className="section">
        <div className="container split-section">
          <article className="info-card">
            <h3>Cuotas y que incluye</h3>
            <p>
              <strong>Matricula:</strong> {pricing.enrollment}
            </p>
            <p>
              <strong>Cuota mensual:</strong> {pricing.monthlyFee}
            </p>
            <ul className="plain-list">
              {pricing.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3>Promociones</h3>
            <ul className="plain-list">
              {pricing.promos.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <RegistrationForm title="Inscripcion y reserva de vacante" />
        </div>
      </section>

      <CTASection
        title="Convierte esta visita en una inscripcion"
        description="Si ya tienes claro el grupo, completa el formulario y te enviamos confirmacion por WhatsApp."
      />
    </>
  )
}

export default RegistrationPage
