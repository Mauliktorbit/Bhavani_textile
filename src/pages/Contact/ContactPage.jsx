import PageHero from '../../components/common/PageHero/PageHero'
import Contact from '../../components/sections/Contact/Contact'

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Wholesale enquiries, catalogue requests, and dealer onboarding."
        image="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=80"
      />
      <Contact />
    </>
  )
}
