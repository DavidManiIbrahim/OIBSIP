import Reveal from './Reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  italic?: string
  intro?: string
  align?: 'left' | 'center'
}

/** Shared oversized serif heading used at the top of every section. */
export default function SectionHeading({ eyebrow, title, italic, intro, align = 'left' }: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'items-start'
  return (
    <Reveal className={`flex max-w-4xl flex-col gap-6 ${alignment}`}>
      <div className="flex items-center gap-4">
        <span className="h-px w-10 bg-gold" aria-hidden="true" />
        <p className="eyebrow">{eyebrow}</p>
      </div>
      <h2 className="display text-5xl sm:text-6xl lg:text-8xl">
        {title}
        {italic && <em className="gold-text mt-2 block font-serif italic">{italic}</em>}
      </h2>
      {intro && <p className="max-w-2xl text-base leading-relaxed text-mist sm:text-lg">{intro}</p>}
    </Reveal>
  )
}
