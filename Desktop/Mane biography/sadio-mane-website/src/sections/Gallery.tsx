import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import PhotoFrame from '../components/PhotoFrame'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

type Category = 'All' | 'Liverpool' | 'Senegal' | 'Career'

type GalleryItem = {
  src: string
  alt: string
  caption: string
  category: Exclude<Category, 'All'>
}

// Drop the matching files into public/images/gallery/ (see public/images/README.md).
const items: GalleryItem[] = [
  { src: '/images/gallery/01.jpg', alt: 'Sadio Mané in action for Liverpool', caption: 'Liverpool · 2017', category: 'Liverpool' },
  { src: '/images/gallery/02.jpg', alt: 'Sadio Mané on the podium with the Africa Cup of Nations trophy', caption: 'Africa Cup of Nations · Podium', category: 'Senegal' },
  { src: '/images/gallery/03.jpg', alt: 'Sadio Mané in a league match for Red Bull Salzburg', caption: 'Salzburg · Early Europe', category: 'Career' },
  { src: '/images/gallery/04.jpg', alt: 'Sadio Mané playing for Senegal at the 2018 World Cup', caption: 'Senegal · 2018 World Cup', category: 'Senegal' },
  { src: '/images/gallery/05.jpg', alt: 'Sadio Mané entering the pitch for Senegal', caption: 'Senegal · Matchday', category: 'Senegal' },
  { src: '/images/gallery/06.jpg', alt: 'Sadio Mané and the Senegal squad in a team talk', caption: 'Senegal · Team talk', category: 'Senegal' },
  { src: '/images/gallery/07.jpg', alt: 'Sadio Mané playing for Al-Nassr', caption: 'Al-Nassr · AFC Champions League 2023', category: 'Career' },
  { src: '/images/gallery/08.jpg', alt: 'Sadio Mané in a match for FC Salzburg', caption: 'Salzburg · Matchday', category: 'Career' },
]

const categories: Category[] = ['All', 'Liverpool', 'Senegal', 'Career']

export default function Gallery() {
  const [filter, setFilter] = useState<Category>('All')
  const [open, setOpen] = useState<number | null>(null)

  const visible = filter === 'All' ? items : items.filter((i) => i.category === filter)
  const current = open !== null ? visible[open] : null

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((o) => (o === null ? null : (o + 1) % visible.length))
      if (e.key === 'ArrowLeft') setOpen((o) => (o === null ? null : (o - 1 + visible.length) % visible.length))
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, visible.length])

  return (
    <section id="gallery" className="relative bg-ink py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading eyebrow="10 — Photo Gallery" title="A life" italic="in frames." />

        <div className="mt-12 flex flex-wrap gap-3" role="group" aria-label="Filter photos">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => { setFilter(c); setOpen(null) }}
              aria-pressed={filter === c}
              className={`hairline px-5 py-2 text-[0.7rem] uppercase tracking-[0.22em] transition ${
                filter === c ? 'bg-gold text-ink' : 'text-bone/70 hover:text-gold'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-12 grid auto-rows-[18rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((item, i) => (
              <motion.li
                key={item.src}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className={i % 5 === 0 ? 'sm:row-span-2' : ''}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`Open photo: ${item.caption}`}
                  className="block h-full w-full text-left"
                >
                  <PhotoFrame src={item.src} alt={item.alt} caption={item.caption} className="h-full w-full border border-line" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal className="mt-6 text-xs text-mist">Gallery photos appear automatically once files are added to public/images/gallery.</Reveal>
      </div>

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm"
            onClick={() => setOpen(null)}
          >
            <motion.div
              key={current.src}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="relative h-[80vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <PhotoFrame src={current.src} alt={current.alt} caption={current.caption} className="h-full w-full border border-line" />
            </motion.div>
            <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute right-5 top-5 grid h-11 w-11 place-items-center border border-line text-bone hover:text-gold">
              <X className="h-5 w-5" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); setOpen((o) => (o === null ? null : (o - 1 + visible.length) % visible.length)) }} aria-label="Previous photo" className="absolute left-5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center border border-line text-bone hover:text-gold">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); setOpen((o) => (o === null ? null : (o + 1) % visible.length)) }} aria-label="Next photo" className="absolute right-5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center border border-line text-bone hover:text-gold">
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
