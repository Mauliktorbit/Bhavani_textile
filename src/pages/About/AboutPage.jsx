import PageHero from '../../components/common/PageHero/PageHero'
import About from '../../components/sections/About/About'
import WhyChooseUs from '../../components/sections/WhyChooseUs/WhyChooseUs'
import TrustBanner from '../../components/sections/TrustBanner/TrustBanner'

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Bhavani Textile"
        subtitle="A luxury wholesale fabric house dedicated to shirting, suiting, linen and designer fabric rolls."
        image="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1600&q=80"
      />
      <About />
      <WhyChooseUs />
      <TrustBanner />
    </>
  )
}
