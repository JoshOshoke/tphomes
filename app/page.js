import Hero from './components/Hero'
import BrandStatement from './components/BrandStatement'
import Manifesto from './components/Manifesto'
import Properties from './components/Properties'
import ParallaxQuote from './components/ParallaxQuote'
import Services from './components/Services'
import Locations from './components/Locations'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <BrandStatement />
      <Manifesto />
      <Properties />
      <ParallaxQuote />
      <Services />
      <Locations />
      <CTA />
      <Footer />
    </main>
  )
}