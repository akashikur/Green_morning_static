import { SITE_NAME } from '../config'
import WhatsAppButton, { WHATSAPP_MESSAGES } from './WhatsAppButton'
import Logo from './Logo'

const chatBubbles = [
  { type: 'in', text: `Welcome to ${SITE_NAME}! What would you like today?`, delay: 0.8 },
  { type: 'out', text: '2 kg tomatoes, 1 spinach bundle, and 1L milk please', delay: 1.4 },
  { type: 'in', text: 'Got it! Your total is ₹245. Pay via UPI or COD?', delay: 2.0 },
  { type: 'out', text: 'UPI please', delay: 2.6 },
  { type: 'in', text: 'Payment link sent ✓ Delivery by 9 AM tomorrow', delay: 3.2 },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__blobs" aria-hidden="true">
        <span className="hero__blob hero__blob--1" />
        <span className="hero__blob hero__blob--2" />
        <span className="hero__blob hero__blob--3" />
      </div>

      <div className="container hero__grid">
        <div className="hero__content">
          <span className="badge badge--pulse">Fresh · Local · Delivered</span>
          <h1 className="hero__title">
            <span className="hero__line hero__line--1">Your morning groceries,</span>
            <span className="hero__line hero__line--2 hero__accent">ordered on WhatsApp</span>
          </h1>
          <p className="hero__lead hero__line hero__line--3">
            {SITE_NAME} brings farm-fresh vegetables, fruits, dairy, and pantry essentials
            straight to your door. Browse items, build your cart, pay, and track delivery — all
            inside WhatsApp.
          </p>
          <div className="hero__actions hero__line hero__line--4">
            <WhatsAppButton message={WHATSAPP_MESSAGES.order} variant="whatsapp">
              Start ordering on WhatsApp
            </WhatsAppButton>
            <a href="#how-it-works" className="btn btn--ghost">
              See how it works
            </a>
          </div>
          <p className="hero__note hero__line hero__line--5">
            ✓ Item selection in chat · ✓ Secure payment · ✓ Same-day delivery
          </p>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="phone-mockup phone-mockup--float">
            <div className="phone-mockup__header">
              <Logo size="avatar" animated />
              <div>
                <strong>{SITE_NAME}</strong>
                <span className="phone-mockup__status">
                  <span className="status-dot" /> Online · Replies instantly
                </span>
              </div>
            </div>
            <div className="phone-mockup__chat">
              {chatBubbles.map((bubble, i) => (
                <div
                  key={i}
                  className={`bubble bubble--${bubble.type} bubble--chat`}
                  style={{ '--chat-delay': `${bubble.delay}s` }}
                >
                  {bubble.text}
                </div>
              ))}
            </div>
          </div>
          <div className="hero__float hero__float--1">🥬</div>
          <div className="hero__float hero__float--2">🍎</div>
          <div className="hero__float hero__float--3">🥛</div>
        </div>
      </div>
    </section>
  )
}
