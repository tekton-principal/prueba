import SectionHeader from './ui/SectionHeader.jsx'
import Reveal from './ui/Reveal.jsx'
import { testimonials } from '../data/content.js'

export default function Testimonials() {
  return (
    <section className="section" id="testimonios">
      <div className="container">
        <SectionHeader
          eyebrow="Testimonios"
          title="Lo que dicen quienes ya automatizaron"
        />
        <div className="grid grid--3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 100} className="card card--quote" as="figure">
              <div className="stars" aria-label="5 de 5">★★★★★</div>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <span className="avatar">{t.initials}</span>
                <span>
                  <b>{t.name}</b>
                  <small>{t.role}</small>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
