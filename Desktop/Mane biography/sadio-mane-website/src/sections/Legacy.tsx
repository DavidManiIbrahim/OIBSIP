import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

export default function Legacy() {
  return (
    <section id="legacy" className="relative overflow-hidden bg-ink py-28 lg:py-48">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(212,175,95,0.16),transparent_60%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-5 text-center lg:px-10">
        <SectionHeading
          align="center"
          eyebrow="11 — Final Legacy"
          title="From a village"
          italic="to the world’s stages."
        />

        <Reveal className="mt-16 space-y-8 text-lg leading-[1.85] text-bone/75 lg:text-xl">
          <p>
            Sadio Mané’s career is a story of persistence: a boy from Bambali who was told football was not for him,
            who left home to chase it, and who became a Champions League winner, a two-time Africa Cup of Nations
            champion and a benefactor to the community that raised him.
          </p>
          <p>
            For Senegal, he is a symbol of what is possible. For Liverpool supporters, he is one of the wingers who
            made Anfield a place to fear. For his village, he is proof that the road out can lead back.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mt-16 flex flex-col items-center gap-6">
          <div className="h-px w-24 bg-gold" aria-hidden="true" />
          <p className="font-serif text-4xl italic text-gold-bright md:text-6xl">The legend continues.</p>
          <a href="#top" className="hairline mt-6 px-8 py-3 text-xs uppercase tracking-[0.25em] text-bone transition hover:bg-gold hover:text-ink">
            Back to the top
          </a>
        </Reveal>
      </div>
    </section>
  )
}
