import { useEffect } from 'react'
import { Outlet, useParams } from 'react-router-dom'
import { isLang, LangProvider, useLang } from '../lib/i18n'
import Header from './Header'
import Footer from './Footer'

function Chrome() {
  const { t } = useLang()
  return (
    <>
      <a className="skip-link" href="#main">
        {t.a11y.skip}
      </a>
      <Header />
      <main id="main" className="site-main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default function SiteLayout() {
  const { lang: raw } = useParams()
  const lang = isLang(raw) ? raw : 'en'

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <LangProvider lang={lang}>
      <Chrome />
    </LangProvider>
  )
}
