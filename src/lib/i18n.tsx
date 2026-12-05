import { createContext, useContext, useMemo, type ReactNode } from 'react'

export type Lang = 'en' | 'no'
export const LANGS: readonly Lang[] = ['en', 'no']
export const DEFAULT_LANG: Lang = 'en'

const en = {
  meta: {
    homeTitle: 'Maciej Papke — software engineer, geometry pipelines',
    homeDescription:
      'Software engineer working on IFC, Revit and computational geometry. Architect by training, Python by trade.',
  },
  nav: { writing: 'Writing', projects: 'Projects', about: 'About' },
  a11y: { skip: 'Skip to content', switchLanguage: 'Switch language' },
  home: {
    kicker: 'Software engineer — geometry pipelines',
    title: 'I make building models drawable.',
    lead: 'Architect by training, Python by trade. I read IFC models, rebuild them natively in authoring tools, and turn them into drawings a reviewer will accept.',
    currentLabel: 'Currently',
    current: 'ifc2plan — IFC in, permit-ready plan drawings out.',
    latestLabel: 'Latest',
    writingCta: 'Read the notes',
    aboutCta: 'About me',
  },
  writing: {
    title: 'Writing',
    lead: 'Notes from building AEC software: what broke, what I measured, what I would do differently.',
    empty: 'The first posts are being written.',
  },
  post: { back: 'All writing', readingTime: 'min read' },
  projects: {
    title: 'Projects',
    lead: 'Things you can actually run. Most of my production work lives in private client repositories — these are the public ones.',
    empty: 'In progress. The first one lands soon.',
  },
  about: {
    title: 'About',
    lead: 'Architect, then engineer. The order matters less than it sounds.',
    p1: 'I studied architecture and urban planning, then spent two years building the software that turns building models into drawings. That turned out to be the part I actually wanted to do.',
    p2: 'Since then most of my work has been geometry: reading IFC models as the graphs they are, rebuilding them natively inside authoring tools, and making the result something a reviewer will accept. It is unglamorous and it is measurable, which is why I like it.',
  },
  notFound: {
    title: 'Nothing here',
    lead: 'That page does not exist.',
    back: 'Back to the index',
  },
  footer: {
    location: 'Trondheim, Norway',
    built: 'React and MDX. No template.',
  },
}

const no: typeof en = {
  meta: {
    homeTitle: 'Maciej Papke — programvareutvikler, geometri',
    homeDescription:
      'Programvareutvikler som jobber med IFC, Revit og beregningsgeometri. Arkitekt i bunn, Python i praksis.',
  },
  nav: { writing: 'Tekster', projects: 'Prosjekter', about: 'Om' },
  a11y: { skip: 'Hopp til innhold', switchLanguage: 'Bytt språk' },
  home: {
    kicker: 'Programvareutvikler — geometri',
    title: 'Jeg gjør bygningsmodeller tegnbare.',
    lead: 'Arkitekt i bunn, Python i praksis. Jeg leser IFC-modeller, bygger dem opp igjen i fagverktøy, og gjør dem om til tegninger en saksbehandler godtar.',
    currentLabel: 'Akkurat nå',
    current: 'ifc2plan — IFC inn, godkjenningsklare plantegninger ut.',
    latestLabel: 'Siste',
    writingCta: 'Les tekstene',
    aboutCta: 'Om meg',
  },
  writing: {
    title: 'Tekster',
    lead: 'Notater fra arbeid med AEC-programvare: hva som feilet, hva jeg målte, hva jeg ville gjort annerledes.',
    empty: 'De første tekstene skrives nå.',
  },
  post: { back: 'Alle tekster', readingTime: 'min lesing' },
  projects: {
    title: 'Prosjekter',
    lead: 'Ting du faktisk kan kjøre. Det meste av produksjonsarbeidet mitt ligger i private kunderepoer — dette er de offentlige.',
    empty: 'Under arbeid. Det første kommer snart.',
  },
  about: {
    title: 'Om',
    lead: 'Arkitekt, så utvikler. Rekkefølgen betyr mindre enn det høres ut som.',
    p1: 'Jeg studerte arkitektur og byplanlegging, og brukte deretter to år på å bygge programvaren som gjør bygningsmodeller om til tegninger. Det viste seg å være den delen jeg egentlig ville holde på med.',
    p2: 'Siden da har det meste handlet om geometri: lese IFC-modeller som de grafene de er, bygge dem opp igjen i fagverktøy, og gjøre resultatet til noe en saksbehandler godtar. Det er lite glamorøst og det er målbart, og det er derfor jeg liker det.',
  },
  notFound: {
    title: 'Ingenting her',
    lead: 'Den siden finnes ikke.',
    back: 'Tilbake til forsiden',
  },
  footer: {
    location: 'Trondheim, Norge',
    built: 'React og MDX. Ingen mal.',
  },
}

export const dict: Record<Lang, typeof en> = { en, no }

export function isLang(value: string | undefined): value is Lang {
  return value === 'en' || value === 'no'
}

type LangContextValue = { lang: Lang; t: typeof en }

const LangContext = createContext<LangContextValue>({ lang: DEFAULT_LANG, t: en })

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const value = useMemo(() => ({ lang, t: dict[lang] }), [lang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang(): LangContextValue {
  return useContext(LangContext)
}
