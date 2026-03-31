import PageBanner from '../components/PageBanner.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import CTASection from '../components/CTASection.jsx'
import usePageMeta from '../hooks/usePageMeta'
import { blogPosts } from '../data/siteData'

function BlogPage() {
  usePageMeta('Blog', 'Noticias, torneos, resultados y contenidos utiles para familias y jugadores.')

  return (
    <>
      <PageBanner
        eyebrow="Blog y noticias"
        title="Contenido que mejora SEO y confianza"
        description="Resultados, eventos y notas de valor para posicionar la academia en busquedas locales."
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Ultimas publicaciones"
            title="Un blog pensado para atraer y convertir"
            description="Cada entrada responde dudas frecuentes de familias y refuerza autoridad de la academia."
          />

          <div className="grid grid--three">
            {blogPosts.map((post) => (
              <article key={post.title} className="info-card">
                <p className="eyebrow">{post.category}</p>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="¿Quieres saber si hay vacantes?"
        description="No pierdas tiempo: te respondemos por WhatsApp con categoria, horarios y proximo paso."
      />
    </>
  )
}

export default BlogPage
