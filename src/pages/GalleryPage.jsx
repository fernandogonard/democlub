import PageBanner from '../components/PageBanner.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import CTASection from '../components/CTASection.jsx'
import usePageMeta from '../hooks/usePageMeta'
import { galleryItems } from '../data/siteData'

function GalleryPage() {
  usePageMeta('Galeria', 'Fotos de entrenamientos, partidos y actividades de la academia.')

  return (
    <>
      <PageBanner
        eyebrow="Galeria"
        title="Imagenes reales del dia a dia"
        description="La galeria es clave para padres: muestra entorno, intensidad de trabajo y clima del club."
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Entrenamientos y eventos"
            title="Una experiencia visible"
            description="Bloques visuales listos para reemplazar por fotos reales del club cuando las tengas disponibles."
          />

          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <article key={item.title} className="gallery-item">
                <div className="gallery-item__placeholder" aria-hidden="true"></div>
                <h3>{item.title}</h3>
                <p>{item.tag}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Conoce el ambiente de entrenamiento"
        description="Si quieres visitar una practica abierta, te coordinamos dia y horario desde WhatsApp."
        primaryLabel="Solicitar visita"
      />
    </>
  )
}

export default GalleryPage
