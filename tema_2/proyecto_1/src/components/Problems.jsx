import SectionHeader from './ui/SectionHeader.jsx'
import Reveal from './ui/Reveal.jsx'
import { problems } from '../data/content.js'

export default function Problems() {
  return (
    <section className="section" id="problemas">
      <div className="container">
        <SectionHeader
          eyebrow="El problema"
          title="Tu negocio crece, pero tu tiempo no"
          subtitle="Si algo de esto te suena, estás perdiendo ventas y horas cada semana."
        />
        <div className="grid grid--4">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="card card--problem">
              <span className="card__icon">{p.icon}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
