import { categories } from '../data/products'
import WhatsAppButton, { WHATSAPP_MESSAGES } from './WhatsAppButton'
import Reveal from './Reveal'

export default function Categories() {
  return (
    <section id="categories" className="section categories">
      <div className="container">
        <Reveal className="section__header">
          <span className="section__eyebrow">Shop by category</span>
          <h2>What we deliver</h2>
          <p>
            Tap a category to open WhatsApp and browse items with our team. We&apos;ll help you
            pick the freshest stock available today.
          </p>
        </Reveal>

        <div className="categories__grid">
          {categories.map((cat, i) => (
            <Reveal as="article" key={cat.id} className="category-card" delay={i * 80}>
              <span className="category-card__emoji">{cat.emoji}</span>
              <h3>{cat.name}</h3>
              <p>{cat.description}</p>
              <WhatsAppButton
                message={WHATSAPP_MESSAGES.category(cat.name)}
                variant="outline"
                className="category-card__btn"
              >
                Browse on WhatsApp
              </WhatsAppButton>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
