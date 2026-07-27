import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { COLLECTIONS } from '../../../data/siteData'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import LazyImage from '../../common/LazyImage/LazyImage'
import Button from '../../common/Button/Button'
import { useReveal } from '../../../hooks/useReveal'
import styles from './Collections.module.scss'

function CollectionCard({ item, index }) {
  const ref = useReveal({ y: 40, delay: (index % 3) * 0.08 })

  return (
    <article className={styles.card} ref={ref}>
      <div className={styles.media}>
        <LazyImage src={item.image} alt={item.title} zoom />
      </div>
      <div className={styles.body}>
        <div>
          <h3>{item.title}</h3>
          <p>
            {item.brand} · {item.category}
          </p>
          <strong>{item.designs} Designs</strong>
        </div>
        <Link to={item.path} className={styles.explore} aria-label={`Explore ${item.title}`}>
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </article>
  )
}

export default function Collections() {
  return (
    <section className="section section--light" id="collections">
      <div className="container">
        <SectionHeading
          align="center"
          label="Our Range"
          title="Explore Our Premium Collections"
          subtitle="Curated wholesale fabric ranges across shirting, suiting, linen and designer weaves."
          showDivider
        />
        <div className={styles.grid}>
          {COLLECTIONS.map((item, index) => (
            <CollectionCard key={item.id} item={item} index={index} />
          ))}
        </div>
        <div className={styles.cta}>
          <Button to="/catalogue">View All Collections</Button>
        </div>
      </div>
    </section>
  )
}
