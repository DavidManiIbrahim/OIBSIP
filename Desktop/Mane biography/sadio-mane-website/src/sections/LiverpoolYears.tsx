import Reveal from '../components/Reveal'
import PhotoFrame from '../components/PhotoFrame'
import SectionHeading from '../components/SectionHeading'

const moments = [
  {
    year: '2016',
    title: 'The arrival',
    text: 'Signed from Southampton and joined a young Liverpool side rebuilding under Jürgen Klopp.',
  },
  {
    year: '2018',
    title: 'Kyiv, and a near miss',
    text: 'Liverpool reached the UEFA Champions League final, where they lost 3–1 to Real Madrid in Kyiv.',
  },
  {
    year: '2019',
    title: 'Europe conquered',
    text: 'Liverpool beat Tottenham Hotspur 2–0 in Madrid to lift the Champions League. Mané was part of the forward line that made Anfield a fortress.',
  },
  {
    year: '2019–20',
    title: 'The league, at last',
    text: 'Liverpool won the Premier League for the first time in 30 years, the first top-flight title since 1990.',
  },
]

export default function LiverpoolYears() {
  return (
    <section id="liverpool" className="relative overflow-hidden bg-ink-soft py-28 lg:py-40">
      <div className="pointer-events-none absolute -right-40 top-20 h-[32rem] w-[32rem] rounded-full bg-red-900/10 blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="04 — Liverpool Prime Years"
          title="Anfield's"
          italic="fearless wing."
          intro="From 2016 to 2022, Mané was one of the most feared attacking players in Europe — part of a forward line with Mohamed Salah and Roberto Firmino that carried Liverpool to the peak of the modern game."
        />

        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <PhotoFrame src="/images/liverpool.jpg" alt="Sadio Mané and Jürgen Klopp at Liverpool" caption="Liverpool · With Jürgen Klopp" className="aspect-[4/5] border border-line" />
            </Reveal>
          </div>
          <div className="space-y-4 lg:col-span-7">
            {moments.map((m, i) => (
              <Reveal key={m.year} delay={i * 0.08}>
                <article className="hairline grid gap-4 bg-panel/60 p-6 sm:grid-cols-[8rem_1fr] sm:p-8">
                  <p className="font-serif text-4xl text-gold">{m.year}</p>
                  <div>
                    <h3 className="font-serif text-2xl text-bone">{m.title}</h3>
                    <p className="mt-2 leading-relaxed text-mist">{m.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <div className="grid grid-cols-2 gap-px bg-line">
                <div className="bg-ink-soft p-6">
                  <p className="font-serif text-5xl text-bone">269</p>
                  <p className="eyebrow mt-2 text-[0.6rem]">Club appearances</p>
                </div>
                <div className="bg-ink-soft p-6">
                  <p className="font-serif text-5xl text-bone">120</p>
                  <p className="eyebrow mt-2 text-[0.6rem]">Club goals</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-mist">Club totals per lfchistory.net. Premier League-only figures differ (263 apps, 111 goals per premierleague.com).</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
