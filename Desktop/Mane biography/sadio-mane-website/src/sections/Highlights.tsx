import { ExternalLink, Play } from 'lucide-react'
import { useState } from 'react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { highlights } from '../data/content'

export default function Highlights() {
  const [index, setIndex] = useState(0)
  const current = highlights[index]
  const embed = `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(current.query)}`
  const search = `https://www.youtube.com/results?search_query=${encodeURIComponent(current.query)}`

  return (
    <section id="highlights" className="relative bg-ink py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="05 — Football Highlights"
          title="The moments"
          italic="in motion."
          intro="Choose a reel. Each player loads YouTube’s search results for its reel, so no hard-coded video IDs can go stale. If a player shows “unavailable” (embedding can be restricted by region or browser settings), use the link below it to watch on YouTube."
        />

        <Reveal className="mt-16">
          <div className="hairline relative aspect-video w-full overflow-hidden bg-black">
            <iframe
              key={embed}
              src={embed}
              title={current.title}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>

          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <Play className="h-4 w-4 text-gold" aria-hidden="true" />
              <p className="font-serif text-2xl">{current.title}</p>
            </div>
            <a href={search} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold hover:text-gold-bright">
              Open results on YouTube <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div role="tablist" aria-label="Highlight reels" className="mt-10 grid gap-px bg-line sm:grid-cols-3">
          {highlights.map((h, i) => (
            <button
              key={h.title}
              role="tab"
              aria-selected={i === index}
              type="button"
              onClick={() => setIndex(i)}
              className={`bg-ink p-6 text-left transition ${i === index ? 'bg-panel' : 'hover:bg-panel/50'}`}
            >
              <span className="eyebrow text-[0.6rem]">{h.tag}</span>
              <span className={`mt-2 block font-serif text-xl ${i === index ? 'text-gold' : 'text-bone/80'}`}>{h.title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
