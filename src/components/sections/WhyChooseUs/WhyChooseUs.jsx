import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { Award, BadgeIndianRupee, Gem, Play, Sparkles } from 'lucide-react'
import { STATS, WHY_FEATURES } from '../../../data/siteData'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import { useReveal } from '../../../hooks/useReveal'
import styles from './WhyChooseUs.module.scss'

const ICONS = { Award, Gem, Sparkles, BadgeIndianRupee }

export default function WhyChooseUs() {
  const listRef = useReveal({ x: -36, y: 0 })
  const videoRef = useReveal({ y: 36 })
  const statsWrapRef = useReveal({ x: 36, y: 0 })
  const { ref: statsInViewRef, inView } = useInView({ triggerOnce: true, threshold: 0.35 })

  return (
    <section className="section" id="why-us">
      <div className="container">
        <SectionHeading
          align="center"
          label="Advantage"
          title="Why Choose Bhavani Textile"
          subtitle="A wholesale partner built on trust, quality fabric rolls, and premium brand depth."
          showDivider
        />

        <div className={styles.grid}>
          <ul className={styles.features} ref={listRef}>
            {WHY_FEATURES.map((item) => {
              const Icon = ICONS[item.icon] || Award
              return (
                <li key={item.title}>
                  <span className={styles.icon}>
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className={styles.video} ref={videoRef}>
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80"
              alt="Bhavani Textile showroom"
              loading="lazy"
            />
            <button type="button" className={styles.play} aria-label="Watch our video">
              <Play size={22} fill="currentColor" />
            </button>
            <span>Watch Our Video</span>
          </div>

          <div className={styles.stats} ref={statsWrapRef}>
            <div className={styles.statsInner} ref={statsInViewRef}>
              {STATS.map((stat) => (
                <div key={stat.label} className={styles.stat}>
                  <strong>
                    {inView ? (
                      <CountUp end={stat.value} duration={2.2} separator="," />
                    ) : (
                      0
                    )}
                    {stat.suffix}
                  </strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
