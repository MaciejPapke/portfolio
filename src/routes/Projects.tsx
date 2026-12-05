import { useLang } from '../lib/i18n'
import { Seo } from '../lib/seo'

export default function Projects() {
  const { lang, t } = useLang()

  return (
    <div className="shell page">
      <Seo title={`${t.projects.title} — Maciej Papke`} description={t.projects.lead} path={`/${lang}/projects`} />

      <h1 className="page__title">{t.projects.title}</h1>
      <p className="page__lead">{t.projects.lead}</p>

      <p className="muted">{t.projects.empty}</p>
    </div>
  )
}
