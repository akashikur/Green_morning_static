import { SITE_NAME } from '../config'
import WhatsAppButton, { WHATSAPP_MESSAGES } from './WhatsAppButton'
import Logo from './Logo'
import Reveal from './Reveal'

export default function WhatsAppCTA() {
  return (
    <section className="cta">
      <div className="cta__pattern" aria-hidden="true" />
      <div className="container cta__inner">
        <Reveal className="cta__content">
          <h2>Ready for a greener morning?</h2>
          <p>
            Message us on WhatsApp to place your first order. Our team is online every day from
            6 AM to 9 PM to help you shop, pay, and schedule delivery.
          </p>
          <ul className="cta__list">
            <li>Free delivery on orders above ₹499</li>
            <li>Morning slots: 7 AM – 11 AM</li>
            <li>UPI, cards & cash on delivery accepted in chat</li>
          </ul>
          <WhatsAppButton message={WHATSAPP_MESSAGES.order} variant="whatsapp" className="cta__btn">
            Chat with {SITE_NAME}
          </WhatsAppButton>
        </Reveal>
        <Reveal className="cta__visual" delay={200}>
          <div className="cta__logo-wrap">
            <span className="cta__ring cta__ring--1" aria-hidden="true" />
            <span className="cta__ring cta__ring--2" aria-hidden="true" />
            <Logo size="cta" animated />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
