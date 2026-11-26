import Button from './ui/Button.jsx'
import HeroVisual from './HeroVisual.jsx'
import { BOOKING_URL } from '../data/content.js'

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="pill">
            <span className="pill__dot" /> Diagnóstico de automatización gratuito
          </span>

          <h1 className="hero__title">
            Vende más y trabaja menos con <span className="gradient-text">automatización e IA</span>
          </h1>

          <p className="hero__subtitle">
            Implementamos automatizaciones y agentes de IA conectados a tu WhatsApp, email, CRM y
            calendario, para que tu negocio responda más rápido, haga seguimiento a cada lead y
            dependa menos de tareas manuales.
          </p>

          <div className="hero__actions">
            <Button href={BOOKING_URL} size="lg">Reserva una llamada →</Button>
            <Button href="#como-funciona" variant="ghost" size="lg">Ver cómo funciona</Button>
          </div>

          <ul className="hero__trust">
            <li>✓ Llamada de 30 min sin compromiso</li>
            <li>✓ Plan priorizado incluido</li>
            <li>✓ Sin cambiar tus herramientas</li>
          </ul>
        </div>

        <div className="hero__visual">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
