import PageBanner from '../components/PageBanner.jsx'
import RegistrationForm from '../components/RegistrationForm.jsx'
import usePageMeta from '../hooks/usePageMeta'
import { contactInfo, instagramUrl, whatsappHref } from '../data/siteData'

function ContactPage() {
  usePageMeta('Contacto', 'Contacto directo por WhatsApp, formulario, direccion y mapa.')

  return (
    <>
      <PageBanner
        eyebrow="Contacto"
        title="Estamos listos para ayudarte"
        description="Canales directos para responder en minutos y llevar cada consulta a una inscripcion concreta."
      />

      <section className="section">
        <div className="container split-section split-section--map">
          <article className="info-card">
            <h3>Datos de contacto</h3>
            <ul className="plain-list">
              <li>
                <strong>Telefono:</strong>{' '}
                <a href={`tel:${contactInfo.phone.replace(/[^\d+]/g, '')}`}>{contactInfo.phone}</a>
              </li>
              <li>
                <strong>Email:</strong> <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              </li>
              <li>
                <strong>Direccion:</strong> {contactInfo.address}
              </li>
              <li>
                <a className="button button--secondary" href={whatsappHref} target="_blank" rel="noreferrer">
                  Abrir WhatsApp
                </a>
              </li>
              <li>
                <a className="button button--ghost" href={instagramUrl} target="_blank" rel="noreferrer">
                  Ver Instagram oficial
                </a>
              </li>
            </ul>
          </article>

          <iframe
            className="map-frame"
            title="Mapa sede Academia de Futbol Belgrano"
            src={contactInfo.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <RegistrationForm mode="contact" title="Envianos tu consulta" />
        </div>
      </section>
    </>
  )
}

export default ContactPage
