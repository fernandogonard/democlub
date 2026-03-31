import { whatsappHref } from '../data/siteData'

function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribir por WhatsApp"
    >
      WhatsApp
    </a>
  )
}

export default WhatsAppButton
