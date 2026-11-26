import Reveal from './ui/Reveal.jsx'
import ContactForm from './ContactForm.jsx'

export default function FinalCTA() {
  return (
    <section className="section" id="reservar">
      <div className="container">
        <Reveal className="final-cta">
          <h2>Descubre cuántas horas y ventas estás dejando escapar</h2>
          <p>
            Reserva tu llamada estratégica gratuita y te mostramos, con tus propios procesos, qué se
            puede automatizar y cuánto impacto tendría.
          </p>
          <ContactForm />
          <small>Sin compromiso · 30 minutos · Plan de acción incluido</small>
        </Reveal>
      </div>
    </section>
  )
}
