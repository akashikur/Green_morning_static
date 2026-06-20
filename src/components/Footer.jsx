import { WHATSAPP_NUMBER, SITE_NAME } from '../config'
import Logo from './Logo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo size="footer" animated />
          <p>Fresh groceries, ordered and paid for entirely on WhatsApp.</p>
        </div>

        <div className="footer__links">
          <h4>Quick links</h4>
          <a href="#how-it-works">How it works</a>
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
        </div>

        <div className="footer__contact">
          <h4>Contact</h4>
          <p>WhatsApp: +{WHATSAPP_NUMBER.replace(/^(\d{2})/, '$1 ')}</p>
          <p>Hours: 6 AM – 9 PM daily</p>
          <p>Delivery: City & nearby areas</p>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <p>© {year} {SITE_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
