import PageHero from '../../components/common/PageHero/PageHero'
import Gallery from '../../components/sections/Gallery/Gallery'

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="Warehouse floors, fabric rolls, and design samples from Bhavani Textile."
        image="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80"
      />
      <Gallery />
    </>
  )
}
