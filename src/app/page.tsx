import NavBar          from '@/components/layout/NavBar'
import Footer          from '@/components/layout/Footer'
import FloatingContact from '@/components/layout/FloatingContact'
import Hero            from '@/components/sections/Hero'
import Features        from '@/components/sections/Features'
import About           from '@/components/sections/About'
import VideoSection    from '@/components/sections/VideoSection'
import Services        from '@/components/sections/Services'
import News            from '@/components/sections/News'
import ParallaxBanner  from '@/components/sections/ParallaxBanner'
import Pricing         from '@/components/sections/Pricing'
import Certificates    from '@/components/sections/Certificates'
import ContactSection  from '@/components/sections/ContactSection'

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Features />
        <About />
        <VideoSection />
        <Services />
        <News />
        <ParallaxBanner />
        <Pricing />
        <Certificates />
        <ContactSection />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
