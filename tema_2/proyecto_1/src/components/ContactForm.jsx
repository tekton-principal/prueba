import { useState } from 'react'

const EMPTY = { nombre: '', email: '', empresa: '', mensaje: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(v) {
  const e = {}
  if (v.nombre.trim().length < 2) e.nombre = 'Escribe tu nombre.'
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Introduce un email válido.'
  if (v.mensaje.trim().length < 10) e.mensaje = 'Cuéntanos un poco más (mínimo 10 caracteres).'
  return e
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    // TODO: conectar con tu backend / servicio de formularios (Formspree, n8n, etc.).
    setSent(true)
    setValues(EMPTY)
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <strong>¡Gracias! Hemos recibido tu solicitud.</strong>
        <p>Te escribiremos en menos de 24 h para agendar tu llamada.</p>
        <button type="button" className="btn btn--ghost btn--md" onClick={() => setSent(false)}>
          Enviar otra solicitud
        </button>
      </div>
    )
  }

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={`cf-${name}`}>{label}</label>
      {props.as === 'textarea' ? (
        <textarea id={`cf-${name}`} name={name} rows={4} value={values[name]} onChange={onChange}
          aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `cf-${name}-err` : undefined} />
      ) : (
        <input id={`cf-${name}`} name={name} type={props.type || 'text'} value={values[name]} onChange={onChange}
          autoComplete={props.autoComplete} aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `cf-${name}-err` : undefined} />
      )}
      {errors[name] && <span className="field__error" id={`cf-${name}-err`}>{errors[name]}</span>}
    </div>
  )

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="contact-form__row">
        {field('nombre', 'Nombre', { autoComplete: 'name' })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
      </div>
      {field('empresa', 'Empresa (opcional)', { autoComplete: 'organization' })}
      {field('mensaje', '¿Qué te gustaría automatizar?', { as: 'textarea' })}
      <button type="submit" className="btn btn--primary btn--lg">Solicitar mi llamada</button>
    </form>
  )
}
