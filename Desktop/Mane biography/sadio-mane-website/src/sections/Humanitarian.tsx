import { HeartHandshake, GraduationCap, Stethoscope } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { humanitarian } from '../data/content'

const icons = [Stethoscope, GraduationCap, HeartHandshake]

export default function Humanitarian() {
  return (
    <section id="humanitarian" className="relative overflow-hidden bg-ink-soft py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="09 — Humanitarian Contributions"
          title="Giving back"
          italic="to Bambali."
          intro="Mané has become known as one of African football’s most generous benefactors, investing in healthcare and education in the village where he grew up. He received the Socrates Award in 2022 for this work."
        />

        <div className="mt-16 grid gap-px bg-line lg:grid-cols-3">
          {humanitarian.map((h, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={h.title} delay={i * 0.1} className="bg-ink-soft p-10">
                <Icon className="h-8 w-8 text-gold" aria-hidden="true" />
                <p className="eyebrow mt-8">{h.year}</p>
                <h3 className="mt-3 font-serif text-3xl">{h.title}</h3>
                <p className="mt-4 leading-relaxed text-mist">{h.text}</p>
                {h.note && <p className="mt-6 text-xs italic text-mist/70">{h.note}</p>}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
