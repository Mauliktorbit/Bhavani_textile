import { DEALER_BENEFITS } from '../../../data/siteData'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import Button from '../../common/Button/Button'
import { useReveal } from '../../../hooks/useReveal'
import styles from './DealerBenefits.module.scss'

function TimelineItem({ item, index }) {
  const ref = useReveal({ x: index % 2 === 0 ? -40 : 40, y: 0, delay: 0.05 })

  return (
    <div className={styles.item} ref={ref}>
      <div className={styles.step}>{item.step}</div>
      <div className={styles.card}>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </div>
  )
}

export default function DealerBenefits() {
  return (
    <section className={`section section--light ${styles.section}`} id="wholesale">
      <div className="container">
        <SectionHeading
          align="center"
          label="Dealers"
          title="Dealer Benefits"
          subtitle="Partnership advantages designed for fabric shops and bulk buyers."
        />
        <div className={styles.timeline}>
          <div className={styles.line} aria-hidden />
          {DEALER_BENEFITS.map((item, index) => (
            <TimelineItem key={item.step} item={item} index={index} />
          ))}
        </div>
        <div className={styles.cta}>
          <Button to="/wholesale" size="lg">
            Become a Dealer
          </Button>
        </div>
      </div>
    </section>
  )
}
