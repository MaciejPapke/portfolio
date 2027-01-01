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
    current: 'Arc — a browser-based CAD/BIM studio, and my exploration of what BIM software should look like now that LLMs exist.',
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
    lead: 'Software developer. I turn messy building workflows into automation people can rely on.',
    p1: 'Buildings and the city fabric are complex systems, and most of the friction in them is clerical: the re-keying, the manual takeoffs, the drawing that has to be regenerated because someone moved a wall. I take that apart and make it run itself. The goal is clarity, and something a reviewer can trust.',
    p2: 'IFC and Revit is where that shows up most. I read building models as the graphs they really are, rebuild them natively through the Revit API and pyRevit, and get drawings out the other end. I built the IFC conversion path of a production pipeline and owned it.',
    p3: 'Frontend and 3D too: React and three.js, viewers and editors, and the state management that stops them falling over. On the backend it is Python services (Flask, FastAPI), AWS, background jobs, and debugging what happens when one of them dies. The deepest infrastructure in that work was a colleague\'s, and I know where my knowledge stops.',
    p4: 'Python and JavaScript/TypeScript are where I am fluent — the two I used before AI, including internal tooling for Melhus kommune. Since then I work agent-first: I can build in most languages by driving models with tests, diffs and review. Fluency and familiarity are not the same thing, and I try not to confuse the two.',
    p5: 'Right now: Arc, a browser-based CAD/BIM studio. One Three.js scene holds the geometry, and the plan view is an orthographic section through it, so the drawing and the model cannot drift apart. It follows the harness pattern behind modern coding agents — IFC checking against TEK17, an editor and a plan view, and an LLM that plans while deterministic code steers the geometry.',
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
    current: 'Arc — et nettbasert CAD/BIM-studio, og min utforsking av hvordan BIM-programvare bør se ut nå som LLM-er finnes.',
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
    lead: 'Programvareutvikler. Jeg gjør rotete byggeprosesser om til automasjon folk kan stole på.',
    p1: 'Bygg og bygningsmasse er komplekse systemer, og mesteparten av friksjonen i dem er administrativ: tastearbeidet, de manuelle mengdeberegningene, tegningen som må lages på nytt fordi noen flyttet en vegg. Jeg tar det fra hverandre og får det til å gå av seg selv. Målet er klarhet, og noe en saksbehandler kan stole på.',
    p2: 'IFC og Revit er der dette vises mest. Jeg leser bygningsmodeller som de grafene de egentlig er, bygger dem opp igjen gjennom Revit API og pyRevit, og får tegninger ut i andre enden. Jeg bygget IFC-konverteringsdelen av en produksjonspipeline og eide den.',
    p3: 'Frontend og 3D også: React og three.js, viewere og editorer, og tilstandsstyringen som hindrer at de faller sammen. På backend er det Python-tjenester (Flask, FastAPI), AWS, bakgrunnsjobber, og feilsøking av det som skjer når en av dem dør. Den dypeste infrastrukturen i det arbeidet var en kollegas, og jeg vet hvor kunnskapen min stopper.',
    p4: 'Python og JavaScript/TypeScript er der jeg er flytende — de to jeg brukte før AI, blant annet internt verktøy for Melhus kommune. Siden da jobber jeg agent-først: jeg kan bygge i de fleste språk ved å styre modeller med tester, differ og gjennomgang. Flyt og kjennskap er ikke det samme, og jeg prøver å ikke blande dem.',
    p5: 'Akkurat nå: Arc, et nettbasert CAD/BIM-studio. Én Three.js-scene holder geometrien, og planvisningen er et ortografisk snitt gjennom den, slik at tegningen og modellen ikke kan bli uenige. Det følger samme mønster som moderne kodeagenter — IFC-kontroll mot TEK17, en editor og en planvisning, og en LLM som planlegger mens deterministisk kode styrer geometrien.',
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
