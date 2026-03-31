import PageBanner from '../components/PageBanner.jsx'
import ScheduleTable from '../components/ScheduleTable.jsx'
import CTASection from '../components/CTASection.jsx'
import usePageMeta from '../hooks/usePageMeta'
import { scheduleRows } from '../data/siteData'

function SchedulePage() {
  usePageMeta('Horarios', 'Tabla de dias, horarios y categorias de la Academia de Futbol Belgrano.')

  return (
    <>
      <PageBanner
        eyebrow="Horarios"
        title="La informacion mas buscada, en formato simple"
        description="Dias y franjas horarias organizadas para facilitar la decision de inscripcion desde celular."
      />

      <section className="section">
        <div className="container">
          <ScheduleTable rows={scheduleRows} />
        </div>
      </section>

      <CTASection
        title="Reserva tu lugar en el horario disponible"
        description="Si un horario no te funciona, armamos una alternativa segun disponibilidad y categoria."
        primaryLabel="Consultar vacantes"
      />
    </>
  )
}

export default SchedulePage
