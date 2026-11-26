import { useEffect, useState } from 'react'
import { legalDocs } from '../data/legal.js'

// Se abre con #aviso-legal, #privacidad o #cookies y se cierra con Esc, clic fuera o la X.
export default function LegalModal() {
  const [id, setId] = useState(null)

  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.slice(1)
      setId(legalDocs[h] ? h : null)
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const close = () => {
    history.replaceState(null, '', window.location.pathname + window.location.search)
    setId(null)
  }

  useEffect(() => {
    if (!id) return
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [id])

  if (!id) return null
  const doc = legalDocs[id]

  return (
    <div className="modal" onClick={close}>
      <div className="modal__panel" role="dialog" aria-modal="true" aria-labelledby="legal-title"
        onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={close} aria-label="Cerrar">×</button>
        <h2 id="legal-title">{doc.title}</h2>
        <p className="modal__note">Texto de ejemplo: revísalo con un profesional antes de publicar.</p>
        {doc.sections.map((s) => (
          <section key={s.heading}>
            <h3>{s.heading}</h3>
            <p>{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  )
}
