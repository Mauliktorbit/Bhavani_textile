import { FEATURED } from '../../../data/siteData'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import LazyImage from '../../common/LazyImage/LazyImage'
import Button from '../../common/Button/Button'
import { useReveal } from '../../../hooks/useReveal'
import styles from './FeaturedCollections.module.scss'

function FeatureCard({ item, index }) {
  const ref = useReveal({ y: 44, delay: index * 0.08 })

  return (
    <article className={styles.card} ref={ref}>
      <div className={styles.media}>
        <LazyImage src={item.image} alt={item.name} zoom />
        <span className={styles.tag}>{item.type}</span>
      </div>
      <div className={styles.body}>
        <h3>{item.name}</h3>
        <ul>
          <li>
            <span>Quality</span>
            <strong>{item.quality}</strong>
          </li>
          <li>
            <span>Available Colors</span>
            <strong>{item.colors}+</strong>
          </li>
        </ul>
        <Button to="/catalogue" size="sm" variant="outline">
          View Catalogue
        </Button>
      </div>
    </article>
  )
}

export default function FeaturedCollections() {
  return (
    <section className="section" id="featured">
      <div className="container">
        <SectionHeading
          label="Featured"
          title="Signature Fabric Collections"
          subtitle="Handpicked wholesale lines crafted for retailers and garment houses."
        />
        <div className={styles.grid}>
          {FEATURED.map((item, index) => (
            <FeatureCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
