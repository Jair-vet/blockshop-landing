import { useEffect } from 'react'
import { Nav } from './components/Nav/Nav'
import { Hero } from './components/Hero/Hero'
import { About } from './components/About/About'
import { ParallaxDivider } from './components/Parallax/ParallaxDivider'
import { Features } from './components/Features/Features'
import { Precision } from './components/Collection/Precision'
import { Modular } from './components/Collection/Modular'
import { Limited } from './components/Collection/Limited'
import { Newsletter } from './components/Newsletter/Newsletter'
import { Footer } from './components/Footer/Footer'
import { cleanupScrollTriggers } from './animations/gsapTimelines'

function App() {
  useEffect(() => {
    return () => cleanupScrollTriggers()
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <ParallaxDivider />
        <Features />
        <Precision />
        <Modular />
        <Limited />
        <ParallaxDivider text="LEGO · BLOCKS · SETS · COLLECTION · LIMITED · UNIQUE" />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}

export default App
