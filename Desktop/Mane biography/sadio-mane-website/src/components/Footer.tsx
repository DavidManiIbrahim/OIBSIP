import { navLinks } from './Navbar'
import { commonsUrl, photoCredits } from '../data/credits'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-soft">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-3 lg:px-10">
        <div>
          <p className="font-serif text-3xl">
            The Legend of <span className="gold-text">Sadio Mané</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">
            An independent fan biography. Not affiliated with, endorsed by, or connected to Sadio Mané, his clubs or his foundation.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-3 text-xs uppercase tracking-[0.2em] text-bone/70">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="transition hover:text-gold">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="text-sm leading-relaxed text-mist">
          <p className="eyebrow mb-4">Sources</p>
          <p>
            Career figures and dates are drawn from public records including Wikipedia, lfchistory.net and Premier League
            data. Approximate or disputed figures are marked in the text. See <code className="text-bone">SOURCES.md</code> in
            the project for the full list.
          </p>
          <p className="eyebrow mb-4 mt-8">Photo credits</p>
          <p className="text-xs leading-relaxed text-mist/80">
            Photos from Wikimedia Commons, used under their Creative Commons licences:{' '}
            {photoCredits.map((c, i) => (
              <span key={c.file}>
                <a href={commonsUrl(c.commonsTitle)} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-2 hover:text-gold">
                  {c.license}
                </a>
                {i < photoCredits.length - 1 ? ', ' : '.'}
              </span>
            ))}
          </p>
          <p className="mt-6 text-xs text-mist/60">© {new Date().getFullYear()} · Built as a tribute.</p>
        </div>
      </div>
    </footer>
  )
}
