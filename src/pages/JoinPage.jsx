import RegistrationForm from '../components/RegistrationForm.jsx'
import CTASection from '../components/CTASection.jsx'
import usePageMeta from '../hooks/usePageMeta'
import { testimonials } from '../data/siteData'

function JoinPage() {
  usePageMeta(
    'Sumate',
    'Landing de conversion para campañas de Academia de Futbol Belgrano con formulario y CTA directo.',
  )

  return (
    <>
      <section className="sumate-hero">
        <div className="container sumate-hero__grid">
          <div>
            <p className="eyebrow">Landing de conversion</p>
            <h1>Tu vacante puede quedar confirmada hoy.</h1>
            <p>
              Esta pagina esta optimizada para anuncios y trafico de redes: propuesta clara, prueba de
              confianza y formulario simple.
            </p>
            <ul className="plain-list">
              <li>Entrenadores certificados y seguimiento real</li>
              <li>Categorias por edad con metodologia definida</li>
              <li>Respuesta rapida por WhatsApp para cerrar la inscripcion</li>
            </ul>
          </div>

          <RegistrationForm title="Sumate a la Academia Belgrano" compact />
        </div>
      </section>

      <section className="section section--dark">
        <div className="container grid grid--three">
          {testimonials.map((item) => (
            <article className="testimonial-card" key={item.author}>
              <p>“{item.quote}”</p>
              <strong>{item.author}</strong>
            </article>
          ))}
        </div>
      </section>

      <CTASection
        title="¿Listo para empezar?"
        description="Completa el formulario y te contactamos para confirmar categoria, horario y pasos de ingreso."
        primaryLabel="Reservar vacante"
      />
    </>
  )
}

export default JoinPage
