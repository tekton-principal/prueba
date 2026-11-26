import { footerLinks } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#" className="logo">
            <span className="logo__mark">A</span>
            Automatiza<span className="logo__accent">360</span>
          </a>
          <p>Automatizaciones e IA para pymes y negocios digitales que quieren vender más con menos trabajo manual.</p>
        </div>

        {footerLinks.map((col) => (
          <div className="footer__col" key={col.title}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container footer__bottom">
        <small>© {new Date().getFullYear()} Automatiza360. Todos los derechos reservados.</small>
      </div>
    </footer>
  )
}
