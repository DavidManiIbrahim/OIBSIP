import { Crosshair, Gauge, Route, Zap } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { playingStyle } from '../data/content'

const icons = [Gauge, Zap, Route, Crosshair]

export default function PlayingStyle() {
  return (
    <section id="style" className="relative bg-ink py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="08 — Playing Style"
          title="Pace as"
          italic="a weapon."
          intro="Mané’s game is built on speed, aggression and intelligent movement — qualities that made him dangerous from the wing and through the middle."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {playingStyle.map((p, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="hairline h-full bg-panel/50 p-8 transition duration-500 hover:-translate-y-1 hover:border-gold/60">
                  <Icon className="h-7 w-7 text-gold" aria-hidden="true" />
                  <h3 className="mt-6 font-serif text-3xl">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-mist">{p.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
