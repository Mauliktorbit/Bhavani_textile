import Hero from '../../components/sections/Hero/Hero'
import Brands from '../../components/sections/Brands/Brands'
import Collections from '../../components/sections/Collections/Collections'
import NewArrivals from '../../components/sections/NewArrivals/NewArrivals'
import WhyChooseUs from '../../components/sections/WhyChooseUs/WhyChooseUs'
import TrustBanner from '../../components/sections/TrustBanner/TrustBanner'
import About from '../../components/sections/About/About'
import Gallery from '../../components/sections/Gallery/Gallery'
import Testimonials from '../../components/sections/Testimonials/Testimonials'
import Contact from '../../components/sections/Contact/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <Brands />
      <Collections />
      <NewArrivals />
      <WhyChooseUs />
      <TrustBanner />
      <About />
      <Gallery />
      <Testimonials />
      <Contact />
    </>
  )
}
