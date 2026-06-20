import { featuredProducts } from '../data/products'
import WhatsAppButton, { WHATSAPP_MESSAGES } from './WhatsAppButton'
import Reveal from './Reveal'

export default function FeaturedProducts() {
  return (
    <section id="products" className="section products">
      <div className="container">
        <Reveal className="section__header">
          <span className="section__eyebrow">Today&apos;s picks</span>
          <h2>Popular items</h2>
          <p>
            Sample prices for reference. Tap any item to order it directly through WhatsApp —
            we&apos;ll confirm availability and delivery time in chat.
          </p>
        </Reveal>

        <div className="products__grid">
          {featuredProducts.map((product, i) => (
            <Reveal as="article" key={product.id} className="product-card" delay={i * 90}>
              <span className="product-card__shine" aria-hidden="true" />
              <span className="product-card__tag">{product.tag}</span>
              <span className="product-card__emoji">{product.emoji}</span>
              <h3>{product.name}</h3>
              <div className="product-card__price">
                <strong>{product.price}</strong>
                <span>/ {product.unit}</span>
              </div>
              <WhatsAppButton
                message={WHATSAPP_MESSAGES.product(product.name)}
                variant="whatsapp"
                className="product-card__btn"
              >
                Order on WhatsApp
              </WhatsAppButton>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
