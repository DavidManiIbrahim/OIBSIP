import Reveal from '../components/Reveal'
import PhotoFrame from '../components/PhotoFrame'
import SectionHeading from '../components/SectionHeading'

export default function Senegal() {
  return (
    <section id="senegal" className="relative bg-ink py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="06 — Senegal National Team"
          title="Lions of"
          italic="Teranga."
          intro="Mané has been one of the central figures of the Senegal national team, representing the Lions at World Cups and winning the Africa Cup of Nations twice."
        />

        <div className="mt-16 grid gap-px bg-line md:grid-cols-3">
          <Reveal className="bg-ink p-8">
            <p className="font-serif text-6xl text-gold">43</p>
            <p className="eyebrow mt-3">International goals</p>
            <p className="mt-3 text-sm text-mist">In 107 appearances, per Wikipedia. Confirm against the current squad database before citing.</p>
          </Reveal>
          <Reveal delay={0.1} className="bg-ink p-8">
            <p className="font-serif text-6xl text-gold">2×</p>
            <p className="eyebrow mt-3">AFCON champion</p>
            <p className="mt-3 text-sm text-mist">Senegal won the Africa Cup of Nations in 2021 (held 2022) and again in 2025 (held 2026).</p>
          </Reveal>
          <Reveal delay={0.2} className="bg-ink p-8">
            <p className="font-serif text-6xl text-gold">2</p>
            <p className="eyebrow mt-3">World Cup appearances</p>
            <p className="mt-3 text-sm text-mist">Mané was part of Senegal’s squads at the 2018 and 2022 FIFA World Cups.</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <PhotoFrame src="/images/senegal.jpg" alt="Sadio Mané playing for Senegal against France at the 2026 World Cup" caption="Senegal · vs France, 2026" className="aspect-[4/5] border border-line" />
            </Reveal>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-bone/75 lg:col-span-7">
            <Reveal>
              <h3 className="display text-4xl">The 2021 final, decided on penalties</h3>
              <p className="mt-6">
                In the Africa Cup of Nations final against Egypt, the match finished goalless and the title was decided
                on penalties. Mané scored the winning spot-kick, giving Senegal their first continental crown and
                earning him the tournament’s player of the tournament honour.
              </p>
            </Reveal>
            <Reveal>
              <h3 className="display text-4xl">Back on top in 2026</h3>
              <p className="mt-6">
                Senegal won the Africa Cup of Nations again in the 2025 edition (held in early 2026). CAF named Mané the
                best player of the tournament, the third African player to win that award twice.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
