import SectionHeader from './ui/SectionHeader.jsx'
import Reveal from './ui/Reveal.jsx'
import Button from './ui/Button.jsx'
import { steps, BOOKING_URL } from '../data/content.js'

export default function HowItWorks() {
  return (
    <section className="section" id="como-funciona">
      <div className="container">
        <SectionHeader
          eyebrow="Cómo funciona"
          title="De la primera llamada a resultados medibles en 3 pasos"
          subtitle="Un proceso claro, sin jerga técnica y sin reemplazar lo que ya te funciona."
        />
        <div className="steps">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 120} className="step">
              <span className="step__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="section__cta">
          <Button href={BOOKING_URL} size="lg">Empezar con el diagnóstico gratuito</Button>
        </Reveal>
      </div>
    </section>
  )
}
