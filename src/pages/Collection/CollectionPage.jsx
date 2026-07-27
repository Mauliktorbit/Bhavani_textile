import PageHero from '../../components/common/PageHero/PageHero'
import Collections from '../../components/sections/Collections/Collections'
import Brands from '../../components/sections/Brands/Brands'
import Button from '../../components/common/Button/Button'

export default function CollectionPage({ title, subtitle, image, filter }) {
  return (
    <>
      <PageHero title={title} subtitle={subtitle} image={image} />
      <Collections />
      <Brands />
      <section className="section section--light">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
            {filter || title}
          </h2>
          <p style={{ marginBottom: '1.75rem', maxWidth: '42ch', marginInline: 'auto' }}>
            Request the latest wholesale catalogue for this collection. Available in fabric
            rolls (than) for retailers and manufacturers.
          </p>
          <Button to="/contact" size="lg">
            Request Catalogue
          </Button>
        </div>
      </section>
    </>
  )
}
