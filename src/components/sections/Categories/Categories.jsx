import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { CATEGORIES } from '../../../data/siteData'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import LazyImage from '../../common/LazyImage/LazyImage'
import { useReveal } from '../../../hooks/useReveal'
import styles from './Categories.module.scss'

function CategoryCard({ item, index }) {
  const ref = useReveal({ y: 40, delay: (index % 4) * 0.06 })

  return (
    <article className={styles.card} ref={ref}>
      <div className={styles.media}>
        <LazyImage src={item.image} alt={item.title} zoom />
      </div>
      <div className={styles.body}>
        <h3>{item.title}</h3>
        <Link to={item.path} className={styles.cta}>
          Explore <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  )
}

export default function Categories() {
  return (
    <section className="section section--light" id="categories">
      <div className="container">
        <SectionHeading
          align="center"
          label="Collections"
          title="Fabric Categories"
          subtitle="Curated wholesale ranges across shirting, suiting, and designer weaves."
        />
        <div className={styles.grid}>
          {CATEGORIES.map((item, index) => (
            <CategoryCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
