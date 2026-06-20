import Header from './components/Header'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import HowItWorks from './components/HowItWorks'
import Categories from './components/Categories'
import FeaturedProducts from './components/FeaturedProducts'
import WhatsAppCTA from './components/WhatsAppCTA'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Highlights />
        <HowItWorks />
        <Categories />
        <FeaturedProducts />
        <WhatsAppCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
