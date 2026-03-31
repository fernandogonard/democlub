import PageBanner from '../components/PageBanner.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import CategoryCard from '../components/CategoryCard.jsx'
import CTASection from '../components/CTASection.jsx'
import usePageMeta from '../hooks/usePageMeta'
import { categories } from '../data/siteData'

function CategoriesPage() {
  usePageMeta('Categorias', 'Categorias por edades, objetivos, nivel y horarios de entrenamiento.')

  return (
    <>
      <PageBanner
        eyebrow="Categorias"
        title="Cada etapa tiene su metodo"
        description="Segmentamos por edad para trabajar objetivos tecnicos, fisicos y emocionales con progresion real."
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Plan por edad"
            title="De iniciacion a competitivo"
            description="Esta pagina resuelve una de las dudas mas comunes antes de una consulta: en que grupo entra cada jugador."
          />

          <div className="grid grid--two">
            {categories.map((item) => (
              <CategoryCard key={item.name} {...item} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Te ayudamos a elegir categoria"
        description="Si no estas seguro del grupo ideal, escribinos y coordinamos una evaluacion inicial."
        primaryLabel="Quiero una evaluacion"
      />
    </>
  )
}

export default CategoriesPage
