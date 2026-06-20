import WhatsAppButton, { WHATSAPP_MESSAGES } from './WhatsAppButton'
import Logo from './Logo'

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Logo size="header" animated />

        <nav className="nav" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
        </nav>

        <WhatsAppButton message={WHATSAPP_MESSAGES.order} variant="primary" className="header__cta">
          Order now
        </WhatsAppButton>
      </div>
    </header>
  )
}
