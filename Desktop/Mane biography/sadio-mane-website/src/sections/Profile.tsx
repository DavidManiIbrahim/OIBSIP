import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import PhotoFrame from '../components/PhotoFrame'
import { careerStats } from '../data/content'

export default function Profile() {
  return (
    <section id="profile" className="relative bg-ink py-28 lg:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <Reveal>
            <PhotoFrame
              src="/images/profile.jpg"
              alt="Sadio Mané portrait"
              caption="Portrait"
              className="aspect-[4/5] border border-line"
            />
          </Reveal>
        </div>

        <div className="flex flex-col gap-12 lg:col-span-7">
          <SectionHeading
            eyebrow="01 — Player Profile"
            title="Forward."
            italic="Born for the big stage."
            intro="Sadio Mané is a Senegalese professional footballer who plays as a forward or winger. He is known for pace, direct dribbling and a ruthless finish, and has won honours across Europe, Africa and Asia."
          />

          <dl className="grid grid-cols-1 border-t border-line sm:grid-cols-2">
            {careerStats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.05} className="border-b border-line py-6 pr-6 sm:odd:border-r">
                <dt className="eyebrow mb-2">{stat.label}</dt>
                <dd className="font-serif text-4xl text-bone">{stat.value}</dd>
                {stat.note && <p className="mt-1 text-xs text-mist">{stat.note}</p>}
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
