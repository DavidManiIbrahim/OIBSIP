import Reveal from '../components/Reveal'
import PhotoFrame from '../components/PhotoFrame'
import SectionHeading from '../components/SectionHeading'

export default function Biography() {
  return (
    <section id="biography" className="relative overflow-hidden bg-ink-soft py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="02 — Childhood & Biography"
          title="A village,"
          italic="a dream, a family's doubt."
        />

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <div className="space-y-8 text-lg leading-[1.85] text-bone/80 lg:col-span-7 lg:text-xl">
            <Reveal>
              <p>
                <span className="float-left mr-3 font-serif text-7xl leading-[0.8] text-gold">S</span>
                adio Mané was born on 10 April 1992 in Bambali, a village in the Sédhiou Region of southern Senegal.
                He grew up in a devout household, and his childhood was shaped by the rhythm of village life and an
                early, unshakeable love of football played on dusty pitches with friends.
              </p>
            </Reveal>
            <Reveal>
              <p>
                Several biographies report that his father, an imam, did not want him to pursue football, and that
                the family’s resistance was a long-running source of tension. Mané left home to chase the game,
                joining the Génération Foot academy in Senegal. Talent scouts noticed him playing in M’Bour in 2009,
                and that opportunity became the first real step on a professional path.
              </p>
            </Reveal>
            <Reveal>
              <p>
                The move to Europe followed: he made his senior debut for FC Metz in France, then moved to Red Bull
                Salzburg in Austria, where his pace and finishing made him impossible to ignore.
                Each step took him further from Bambali, yet the village never left him — a theme that runs through
                his later life as a benefactor.
              </p>
            </Reveal>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <PhotoFrame
                src="/images/childhood.jpg"
                alt="Sadio Mané early career with Red Bull Salzburg"
                caption="Early career · Salzburg, 2012"
                className="aspect-[3/4] border border-line"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="hairline p-6 font-serif text-2xl italic leading-snug text-gold-bright">
                Born in a small village, raised on a dream — the road from Bambali to the world’s biggest stadiums.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
