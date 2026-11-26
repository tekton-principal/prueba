import SectionHeader from './ui/SectionHeader.jsx'
import Reveal from './ui/Reveal.jsx'
import { useCases } from '../data/content.js'

export default function UseCases() {
  return (
    <section className="section section--alt" id="casos">
      <div className="container">
        <SectionHeader
          eyebrow="Casos de uso"
          title="Automatizaciones que se pagan solas"
          subtitle="Algunos de los flujos que implementamos con más frecuencia."
        />
        <div className="grid grid--usecases">
          {useCases.map((u, i) => (
            <Reveal key={u.title} delay={(i % 4) * 70} className="card card--usecase">
              <span className="card__icon">{u.icon}</span>
              <h3>{u.title}</h3>
              <p>{u.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
