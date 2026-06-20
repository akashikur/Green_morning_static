import { highlights } from '../data/products'
import Reveal from './Reveal'

export default function Highlights() {
  return (
    <section className="highlights">
      <div className="container highlights__grid">
        {highlights.map((item, i) => (
          <Reveal key={item.label} className="highlights__item" delay={i * 100}>
            <span className="highlights__value">{item.value}</span>
            <span className="highlights__label">{item.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
