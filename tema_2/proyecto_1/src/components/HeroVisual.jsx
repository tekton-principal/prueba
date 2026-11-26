// Visual del hero: panel tipo dashboard con flujo de automatización y tarjetas flotantes.
const flow = [
  { icon: '📝', label: 'Nuevo lead', meta: 'Formulario web' },
  { icon: '🧠', label: 'IA clasifica', meta: 'Lead caliente · 92' },
  { icon: '💬', label: 'WhatsApp enviado', meta: 'En 40 segundos' },
  { icon: '📅', label: 'Reunión agendada', meta: 'Jueves · 11:00' },
]

const bars = [38, 52, 44, 66, 58, 78, 92]

export default function HeroVisual() {
  return (
    <div className="hv" aria-hidden="true">
      <div className="hv__glow" />

      <div className="hv__panel">
        <div className="hv__topbar">
          <span /><span /><span />
          <small>Panel · Automatiza360</small>
        </div>

        <div className="hv__body">
          <div className="hv__stats">
            <div>
              <small>Horas ahorradas</small>
              <strong>126 h</strong>
              <em>▲ 18 % este mes</em>
            </div>
            <div className="hv__chart">
              {bars.map((h, i) => (
                <span key={i} style={{ height: `${h}%`, animationDelay: `${i * 80}ms` }} />
              ))}
            </div>
          </div>

          <ol className="hv__flow">
            {flow.map((step, i) => (
              <li key={step.label} style={{ animationDelay: `${300 + i * 180}ms` }}>
                <span className="hv__icon">{step.icon}</span>
                <span className="hv__text">
                  <b>{step.label}</b>
                  <small>{step.meta}</small>
                </span>
                <span className="hv__check">✓</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="hv__float hv__float--a">
        <span className="dot" /> Respuesta media <b>1 min 48 s</b>
      </div>
      <div className="hv__float hv__float--b">
        <b>+38 %</b> reuniones agendadas
      </div>
    </div>
  )
}
