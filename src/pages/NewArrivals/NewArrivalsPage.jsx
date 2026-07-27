import PageHero from '../../components/common/PageHero/PageHero'
import NewArrivals from '../../components/sections/NewArrivals/NewArrivals'
import Collections from '../../components/sections/Collections/Collections'

export default function NewArrivalsPage() {
  return (
    <>
      <PageHero
        title="New Arrivals"
        subtitle="Latest fabric thans and designer wholesale drops."
        image="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80"
      />
      <NewArrivals />
      <Collections />
    </>
  )
}
