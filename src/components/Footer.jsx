import { Link } from 'react-router-dom'
import {
  contactInfo,
  instagramHandle,
  instagramUrl,
  navigationLinks,
  whatsappHref,
} from '../data/siteData'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p className="eyebrow">Academia de Futbol Belgrano</p>
          <h2>Entrenamos con metodo, acompanamos con criterio.</h2>
          <p>
            Una web pensada para convertir interes en inscripciones reales, con contacto directo,
            informacion clara y foco absoluto en mobile.
          </p>
        </div>

        <div>
          <h3>Navegacion</h3>
          <ul className="footer__links">
            {navigationLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Contacto</h3>
          <ul className="footer__links">
            <li>
              <a href={`tel:${contactInfo.phone.replace(/[^\d+]/g, '')}`}>{contactInfo.phone}</a>
            </li>
            <li>
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </li>
            <li>{contactInfo.address}</li>
            <li>
              <a href={whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp directo
              </a>
            </li>
            <li>
              <a href={instagramUrl} target="_blank" rel="noreferrer">
                Instagram {instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>© 2026 Academia de Futbol Belgrano. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
