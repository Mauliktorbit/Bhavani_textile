import PageHero from '../../components/common/PageHero/PageHero'
import Brands from '../../components/sections/Brands/Brands'
import TrustBanner from '../../components/sections/TrustBanner/TrustBanner'

export default function BrandsPage() {
  return (
    <>
      <PageHero
        title="Brands We Deal In"
        subtitle="India’s most trusted textile mills — available as wholesale fabric rolls."
        image="https://images.unsplash.com/photo-1558171813-4c088a50545a?auto=format&fit=crop&w=1600&q=80"
      />
      <Brands />
      <TrustBanner />
    </>
  )
}
