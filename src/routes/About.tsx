import { useLang } from '../lib/i18n'
import { Seo } from '../lib/seo'

export default function About() {
  const { lang, t } = useLang()

  return (
    <div className="shell page">
      <Seo title={`${t.about.title} — Maciej Papke`} description={t.about.lead} path={`/${lang}/about`} />

      <h1 className="page__title">{t.about.title}</h1>
      <p className="page__lead">{t.about.lead}</p>

      <div className="prose">
        <p>{t.about.p1}</p>
        <p>{t.about.p2}</p>
        <p>{t.about.p3}</p>
        <p>{t.about.p4}</p>
        <p>{t.about.p5}</p>
      </div>
    </div>
  )
}
