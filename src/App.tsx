import { Navbar } from './components/sections/Navbar'
import { Hero } from './components/sections/Hero'
import { MenuStrip } from './components/sections/MenuStrip'
import { Menu } from './components/sections/Menu'
import { About } from './components/sections/About'
import { Stats } from './components/sections/Stats'
import { Gallery } from './components/sections/Gallery'
import { Testimonials } from './components/sections/Testimonials'
import { Reservation } from './components/sections/Reservation'
import { Footer } from './components/sections/Footer'
import { WhatsAppFab } from './components/WhatsAppFab'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MenuStrip />
        <Menu />
        <About />
        <Stats />
        <Gallery />
        <Testimonials />
        <Reservation />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}

export default App
