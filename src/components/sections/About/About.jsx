import { ABOUT } from '../../../data/siteData'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import LazyImage from '../../common/LazyImage/LazyImage'
import Button from '../../common/Button/Button'
import { useReveal } from '../../../hooks/useReveal'
import styles from './About.module.scss'

export default function About() {
  const imageRef = useReveal({ x: -48, y: 0 })
  const contentRef = useReveal({ x: 48, y: 0, delay: 0.1 })

  return (
    <section className="section section--light" id="about">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.media} ref={imageRef}>
            <div className={styles.frame}>
              <LazyImage
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80"
                alt="Premium fabric rolls at Bhavani Textile"
                zoom
              />
            </div>
            <div className={styles.badge}>
              <strong>25+</strong>
              <span>Years of Textile Excellence</span>
            </div>
          </div>

          <div className={styles.content} ref={contentRef}>
            <SectionHeading
              label="About Us"
              title="A Premium Wholesale Textile House"
              subtitle="Dedicated exclusively to fabric rolls — never ready-made garments."
            />
            <p>{ABOUT.intro}</p>
            <div className={styles.mv}>
              <div>
                <h4>Mission</h4>
                <p>{ABOUT.mission}</p>
              </div>
              <div>
                <h4>Vision</h4>
                <p>{ABOUT.vision}</p>
              </div>
            </div>
            <Button to="/about">Read More</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
