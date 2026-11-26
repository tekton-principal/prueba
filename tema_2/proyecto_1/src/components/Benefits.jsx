import SectionHeader from './ui/SectionHeader.jsx'
import Reveal from './ui/Reveal.jsx'
import { benefits } from '../data/content.js'

export default function Benefits() {
  return (
    <section className="section section--alt" id="beneficios">
      <div className="container">
        <SectionHeader
          eyebrow="Beneficios"
          title="Un negocio que funciona aunque tú no estés mirando"
          subtitle="Sistemas conectados que captan, responden y hacen seguimiento por ti."
        />
        <div className="grid grid--3">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 80} className="card card--benefit">
              <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
