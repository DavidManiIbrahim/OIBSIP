import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { timeline, timelineEvents } from '../data/content'

export default function CareerTimeline() {
  const [active, setActive] = useState(0)
  const entry = timeline[active]

  return (
    <section id="career" className="relative bg-ink py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="03 — Professional Career"
          title="Four countries."
          italic="One relentless path."
          intro="Select a club to explore each chapter of the professional career. Dates follow the clubs' official records and public databases."
        />

        {/* Club selector: horizontally scrollable on mobile */}
        <div className="mt-16 overflow-x-auto pb-4">
          <ol className="relative flex min-w-max gap-2 border-b border-line">
            {timeline.map((t, i) => (
              <li key={`${t.club}-${t.years}`}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className={`relative px-5 pb-5 pt-2 text-left transition ${
                    active === i ? 'text-gold' : 'text-bone/50 hover:text-bone'
                  }`}
                >
                  <span className="block text-[0.65rem] uppercase tracking-[0.3em]">{t.years}</span>
                  <span className="mt-1 block font-serif text-2xl">{t.club}</span>
                  {active === i && (
                    <motion.span layoutId="timeline-underline" className="absolute inset-x-5 -bottom-px h-px bg-gold" />
                  )}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={entry.club + entry.years}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.45 }}
                className="hairline min-h-80 bg-panel p-8 lg:p-12"
              >
                <p className="eyebrow">
                  {entry.years} · {entry.country}
                </p>
                <h3 className="display mt-4 text-5xl lg:text-7xl">{entry.club}</h3>
                <p className="mt-2 font-serif text-xl italic text-gold-bright">{entry.role}</p>
                <p className="mt-8 text-lg leading-relaxed text-bone/75">{entry.summary}</p>
                {entry.highlight && (
                  <span className="mt-8 inline-block border border-gold/50 px-4 py-2 text-[0.65rem] uppercase tracking-[0.25em] text-gold">
                    {entry.highlight}
                  </span>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5">
            <p className="eyebrow mb-6">Key moments</p>
            <ol className="relative space-y-6 border-l border-line pl-8">
              {timelineEvents.map((ev, i) => (
                <Reveal key={ev.year + i} delay={i * 0.04}>
                  <li className="relative">
                    <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_14px_rgba(212,175,95,0.8)]" aria-hidden="true" />
                    <p className="font-serif text-2xl text-gold">{ev.year}</p>
                    <p className="mt-1 text-sm leading-relaxed text-bone/70">{ev.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
