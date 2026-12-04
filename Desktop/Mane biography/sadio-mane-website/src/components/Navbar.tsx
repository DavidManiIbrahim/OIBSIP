import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

export const navLinks = [
  { id: 'profile', label: 'Profile' },
  { id: 'biography', label: 'Biography' },
  { id: 'career', label: 'Career' },
  { id: 'liverpool', label: 'Liverpool' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'senegal', label: 'Senegal' },
  { id: 'trophies', label: 'Trophies' },
  { id: 'style', label: 'Style' },
  { id: 'humanitarian', label: 'Humanitarian' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'legacy', label: 'Legacy' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'border-b border-line bg-ink/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10" aria-label="Main">
        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="font-serif text-xl tracking-wide text-bone">
          SADIO <span className="gold-text">MANÉ</span>
        </a>

        <ul className="hidden items-center gap-5 xl:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => { e.preventDefault(); go(link.id) }}
                className="text-[0.7rem] uppercase tracking-[0.22em] text-bone/70 transition hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="hairline grid h-10 w-10 place-items-center text-bone xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden border-t border-line bg-ink xl:hidden"
          >
            <ul className="grid grid-cols-2 gap-x-6 gap-y-4 px-6 py-6 sm:grid-cols-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => { e.preventDefault(); go(link.id) }}
                    className="text-sm uppercase tracking-[0.2em] text-bone/80 hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
