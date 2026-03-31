import PageBanner from '../components/PageBanner.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import CoachCard from '../components/CoachCard.jsx'
import CTASection from '../components/CTASection.jsx'
import usePageMeta from '../hooks/usePageMeta'
import { coaches } from '../data/siteData'

function CoachesPage() {
  usePageMeta('Entrenadores', 'Equipo tecnico de la Academia de Futbol Belgrano y su experiencia.')

  return (
    <>
      <PageBanner
        eyebrow="Entrenadores"
        title="Un cuerpo tecnico que transmite confianza"
        description="Presentar perfiles con especialidad y trayectoria mejora conversion porque padres y jugadores evalúan la calidad del equipo humano."
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Equipo"
            title="Profesionales con metodologia y experiencia"
            description="Todos los entrenadores trabajan sobre una planificacion comun, con objetivos por categoria y seguimiento individual."
          />
          <div className="grid grid--two">
            {coaches.map((coach) => (
              <CoachCard key={coach.name} {...coach} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Habla con el equipo tecnico"
        description="Te orientamos segun edad, nivel y disponibilidad para asignar el mejor grupo."
        primaryLabel="Quiero asesoramiento"
      />
    </>
  )
}

export default CoachesPage
