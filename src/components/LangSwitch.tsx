import { Link, useLocation } from 'react-router-dom'
import { LANGS, useLang, type Lang } from '../lib/i18n'

/**
 * Switches locale by rewriting the first path segment. Stays client-side,
 * so the page does not reload and scroll position is kept.
 */
export default function LangSwitch() {
  const { lang, t } = useLang()
  const { pathname, search, hash } = useLocation()
  const rest = pathname.split('/').slice(2).join('/')

  const to = (target: Lang) => `/${target}${rest ? `/${rest}` : ''}${search}${hash}`

  return (
    <div className="lang-switch" role="group" aria-label={t.a11y.switchLanguage}>
      {LANGS.map((code) => (
        <Link
          key={code}
          to={to(code)}
          className={code === lang ? 'lang-switch__item is-active' : 'lang-switch__item'}
          aria-current={code === lang ? 'true' : undefined}
          lang={code}
          hrefLang={code}
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </div>
  )
}
