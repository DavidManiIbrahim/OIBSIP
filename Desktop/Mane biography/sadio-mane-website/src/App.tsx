import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Profile from './sections/Profile'
import Biography from './sections/Biography'
import CareerTimeline from './sections/CareerTimeline'
import LiverpoolYears from './sections/LiverpoolYears'
import Highlights from './sections/Highlights'
import Senegal from './sections/Senegal'
import Trophies from './sections/Trophies'
import PlayingStyle from './sections/PlayingStyle'
import Humanitarian from './sections/Humanitarian'
import Gallery from './sections/Gallery'
import Legacy from './sections/Legacy'

export default function App() {
  return (
    <>
      <a
        href="#profile"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <Profile />
        <Biography />
        <CareerTimeline />
        <LiverpoolYears />
        <Highlights />
        <Senegal />
        <Trophies />
        <PlayingStyle />
        <Humanitarian />
        <Gallery />
        <Legacy />
      </main>
      <Footer />
    </>
  )
}
