import { steps } from '../data/products'
import Reveal from './Reveal'

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section how-it-works">
      <div className="container">
        <Reveal className="section__header">
          <span className="section__eyebrow">Simple process</span>
          <h2>Everything happens in WhatsApp</h2>
          <p>
            From picking items to payment and delivery updates — your entire grocery run stays
            in one familiar chat.
          </p>
        </Reveal>

        <div className="steps">
          {steps.map((item, i) => (
            <Reveal as="article" key={item.step} className="step-card" delay={i * 120}>
              <span className="step-card__number">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
