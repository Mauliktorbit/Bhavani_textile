import PageHero from '../../components/common/PageHero/PageHero'
import WhyChooseUs from '../../components/sections/WhyChooseUs/WhyChooseUs'
import TrustBanner from '../../components/sections/TrustBanner/TrustBanner'
import Contact from '../../components/sections/Contact/Contact'
import Brands from '../../components/sections/Brands/Brands'

export default function WholesalePage() {
  return (
    <>
      <PageHero
        title="Wholesale Partnership"
        subtitle="Direct dealer pricing for retailers, boutiques, and garment houses."
        image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80"
      />
      <WhyChooseUs />
      <Brands />
      <TrustBanner />
      <Contact />
    </>
  )
}
