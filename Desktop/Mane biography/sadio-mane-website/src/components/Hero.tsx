import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-ink">
      {/* Cinematic backdrop: layered spotlight, vignette and film grain */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(212,175,95,0.22),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(40,70,120,0.18),transparent_50%)]" aria-hidden="true" />
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,8,10,1)_0%,rgba(7,8,10,0.55)_45%,rgba(7,8,10,0.9)_100%)]"
        aria-hidden="true"
      />
      <div className="grain absolute inset-0" aria-hidden="true" />
      {/* Thin letterbox lines, like a documentary frame */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-32 lg:px-10">
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          animate={{ opacity: 1, letterSpacing: '0.4em' }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
          className="eyebrow mb-8"
        >
          A Documentary Biography · Senegal · Liverpool · The World
        </motion.p>

        <h1 className="display text-[clamp(3.4rem,11vw,10.5rem)]">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            The Legend
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            of <em className="gold-text font-serif italic">Sadio</em>
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            Mané
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-xl text-base leading-relaxed text-bone/75 sm:text-lg">
            From a village in Senegal’s Sédhiou Region to the Anfield Road End, the Champions League and
            the Africa Cup of Nations — the story of a forward who never stopped running towards his dream.
          </p>
          <div className="flex gap-4">
            <a href="#biography" className="hairline whitespace-nowrap px-7 py-3 text-xs uppercase tracking-[0.25em] text-bone transition hover:bg-gold hover:text-ink">
              Begin the story
            </a>
            <a href="#highlights" className="whitespace-nowrap px-7 py-3 text-xs uppercase tracking-[0.25em] text-gold transition hover:text-gold-bright">
              Watch highlights
            </a>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#profile"
        aria-label="Scroll to profile"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.6 }, y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' } }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-gold"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.a>
    </section>
  )
}
