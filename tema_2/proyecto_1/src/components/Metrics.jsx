import Reveal from './ui/Reveal.jsx'
import { metrics } from '../data/content.js'

export default function Metrics() {
  return (
    <section className="metrics" aria-label="Resultados">
      <div className="container">
        <Reveal className="metrics__grid">
          {metrics.map((m) => (
            <div className="metric" key={m.label}>
              <strong className="metric__value">{m.value}</strong>
              <span className="metric__label">{m.label}</span>
              <small className="metric__detail">{m.detail}</small>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
