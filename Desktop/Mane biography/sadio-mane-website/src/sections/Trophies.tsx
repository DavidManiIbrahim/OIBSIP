import { Award } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { trophies } from '../data/content'

export default function Trophies() {
  return (
    <section id="trophies" className="relative bg-ink-soft py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="07 — Trophies & Achievements"
          title="The honours"
          italic="ledger."
          intro="Only honours confirmed by the sources listed in SOURCES.md are included. Individual awards are listed with the year of the ceremony or tournament."
        />

        <ul className="mt-16 grid gap-px bg-line sm:grid-cols-2">
          {trophies.map((t, i) => (
            <li key={`${t.title}-${t.year}`} className="bg-ink-soft">
              <Reveal delay={(i % 2) * 0.08} className="group flex h-full gap-6 p-8 transition hover:bg-panel">
                <Award className="mt-1 h-6 w-6 shrink-0 text-gold transition group-hover:scale-110" aria-hidden="true" />
                <div>
                  <p className="eyebrow text-[0.6rem]">{t.year}</p>
                  <h3 className="mt-2 font-serif text-3xl text-bone">{t.title}</h3>
                  <p className="mt-3 leading-relaxed text-mist">{t.detail}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
