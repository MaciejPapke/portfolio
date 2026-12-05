import { useLang } from '../lib/i18n'

export default function Footer() {
  const { t } = useLang()

  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <p className="mono">{t.footer.location}</p>
        <ul className="site-footer__links">
          <li>
            <a href="https://github.com/MaciejPapke" rel="me">
              GitHub
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/maciej-papke-2a9757145/" rel="me">
              LinkedIn
            </a>
          </li>
          <li>
            <a href="mailto:maciej.papke@gmail.com">Email</a>
          </li>
        </ul>
        <p className="mono muted">{t.footer.built}</p>
      </div>
    </footer>
  )
}
