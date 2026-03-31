import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import FeatureCard from '../components/FeatureCard.jsx'
import CategoryCard from '../components/CategoryCard.jsx'
import TestimonialCard from '../components/TestimonialCard.jsx'
import CTASection from '../components/CTASection.jsx'
import RegistrationForm from '../components/RegistrationForm.jsx'
import usePageMeta from '../hooks/usePageMeta'
import {
  benefits,
  categories,
  contactInfo,
  processSteps,
  sponsors,
  testimonials,
  whatsappHref,
} from '../data/siteData'

function HomePage() {
  usePageMeta(
    'Home',
    'Landing principal de Academia de Futbol Belgrano con CTA directo, beneficios, categorias y formulario de inscripcion.',
  )

  return (
    <>
      <HeroSection />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Por que elegirnos"
            title="Una academia pensada para crecer en serio"
            description="El sitio prioriza conversion: informacion clara, CTA visible y una propuesta con argumentos concretos para familias y jugadores."
          />
          <div className="grid grid--three">
            {benefits.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <SectionHeading
            eyebrow="Categorias"
            title="Grupos por edad y etapa"
            description="Cada categoria trabaja objetivos claros, con horarios definidos y un nivel de exigencia acorde al momento del jugador."
          />
          <div className="grid grid--two">
            {categories.map((item) => (
              <CategoryCard key={item.name} {...item} />
            ))}
          </div>
          <Link className="button button--secondary section-link" to="/categorias">
            Ver categorias completas
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container split-section">
          <div>
            <SectionHeading
              eyebrow="Como funciona"
              title="Un ingreso simple, rapido y acompanado"
              description="El proceso tiene pocos pasos porque el objetivo es convertir consultas en pruebas concretas."
            />
            <div className="stack">
              {processSteps.map((step) => (
                <article key={step.title} className="step-card">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
          <RegistrationForm title="Reserva una entrevista de ingreso" compact />
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionHeading
            eyebrow="Testimonios"
            title="La confianza se construye con resultados y trato humano"
            description="Padres y jugadores necesitan ver evidencia social. Esta seccion esta pensada para reforzar esa decision."
            align="center"
          />
          <div className="grid grid--three">
            {testimonials.map((item) => (
              <TestimonialCard key={item.author} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-section split-section--map">
          <div>
            <SectionHeading
              eyebrow="Ubicacion"
              title="Estamos en General Belgrano, con acceso facil para familias"
              description="Incluimos mapa y vias directas de contacto porque esa informacion suele definir el siguiente clic."
            />
            <p className="contact-summary">{contactInfo.address}</p>
            <div className="inline-actions">
              <a className="button button--secondary" href={whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp directo
              </a>
              <Link className="button button--ghost" to="/contacto">
                Ver pagina de contacto
              </Link>
            </div>
            <div className="sponsor-list">
              {sponsors.map((sponsor) => (
                <span key={sponsor}>{sponsor}</span>
              ))}
            </div>
          </div>
          <iframe
            className="map-frame"
            title="Mapa Academia de Futbol Belgrano"
            src={contactInfo.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      <CTASection
        title="Convierte trafico en inscripciones reales"
        description="La landing /sumate queda lista para campañas, anuncios y derivaciones desde WhatsApp o redes."
      />
    </>
  )
}

export default HomePage
