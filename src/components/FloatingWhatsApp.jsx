import { WhatsAppIcon } from './WhatsAppButton'
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '../config'

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl(WHATSAPP_MESSAGES.order)}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="Order on WhatsApp"
      title="Order on WhatsApp"
    >
      <span className="floating-wa__pulse" aria-hidden="true" />
      <span className="floating-wa__pulse floating-wa__pulse--2" aria-hidden="true" />
      <WhatsAppIcon size={28} />
    </a>
  )
}
