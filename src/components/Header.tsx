import { NavLink } from 'react-router-dom'
import { useLang } from '../lib/i18n'
import LangSwitch from './LangSwitch'

export default function Header() {
  const { lang, t } = useLang()

  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <NavLink to={`/${lang}`} className="brand" aria-label="Maciej Papke">
          <span className="brand__mark" aria-hidden="true">
            MP
          </span>
          <span className="brand__name">Maciej Papke</span>
        </NavLink>

        <nav className="nav" aria-label="Primary">
          <NavLink to={`/${lang}/writing`} className="nav__link">
            {t.nav.writing}
          </NavLink>
          <NavLink to={`/${lang}/projects`} className="nav__link">
            {t.nav.projects}
          </NavLink>
          <NavLink to={`/${lang}/about`} className="nav__link">
            {t.nav.about}
          </NavLink>
        </nav>

        <LangSwitch />
      </div>
    </header>
  )
}
