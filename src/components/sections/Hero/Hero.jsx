import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade } from 'swiper/modules'
import { ArrowDown, ArrowRight, Award, Download, Package, Sparkles } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/effect-fade'
import Button from '../../common/Button/Button'
import { HERO_FEATURES } from '../../../data/siteData'
import slide1 from '../../../assets/hero/slide-1.png'
import slide2 from '../../../assets/hero/slide-2.png'
import slide3 from '../../../assets/hero/slide-3.png'
import slide4 from '../../../assets/hero/slide-4.png'
import slide5 from '../../../assets/hero/slide-5.png'
import slide6 from '../../../assets/hero/slide-6.png'
import slide7 from '../../../assets/hero/slide-7.png'
import styles from './Hero.module.scss'

const ICONS = { Award, Sparkles, Package }

const HERO_SLIDES = [
  { src: slide1, alt: 'Premium suiting fabric rolls' },
  { src: slide2, alt: 'Designer fabric colour collection' },
  { src: slide3, alt: 'Wholesale fabric warehouse rolls' },
  { src: slide4, alt: 'Bhavani Textile fabric showroom' },
  { src: slide5, alt: 'Colourful shirting fabric inventory' },
  { src: slide6, alt: 'Luxury textile boutique' },
  { src: slide7, alt: 'Premium fabric than collection' },
]

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.glow} aria-hidden />
      <div className={styles.pattern} aria-hidden />
      <div className={styles.goldArc} aria-hidden />

      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <motion.span
            className={styles.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Wholesale Fabric Distributor
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
          >
            Premium Shirting & Suiting Fabrics
          </motion.h1>

          <motion.p
            className={styles.sub}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
          >
            Discover exclusive fabric rolls from India’s most trusted textile brands.
            Built for retailers, tailors, boutiques, and garment manufacturers.
          </motion.p>

          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34 }}
          >
            <Button to="/catalogue" size="md" magnetic={false}>
              Explore Collection <ArrowRight size={16} />
            </Button>
            <Button to="/catalogue" variant="secondary" size="md" magnetic={false}>
              <Download size={15} /> Download Catalogue
            </Button>
          </motion.div>

          <motion.ul
            className={styles.features}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.46 }}
          >
            {HERO_FEATURES.map((item) => {
              const Icon = ICONS[item.icon] || Award
              return (
                <li key={item.title}>
                  <span className={styles.featureIcon}>
                    <Icon size={18} strokeWidth={1.7} />
                  </span>
                  <em>{item.title}</em>
                </li>
              )
            })}
          </motion.ul>
        </div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, x: 48, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.imageWrap}>
            <Swiper
              modules={[Autoplay, EffectFade]}
              effect="fade"
              fadeEffect={{ crossFade: true }}
              loop
              speed={900}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              className={styles.swiper}
              aria-label="Fabric collection slider"
            >
              {HERO_SLIDES.map((slide, index) => (
                <SwiperSlide key={`${slide.alt}-${index}`}>
                  <img src={slide.src} alt={slide.alt} loading={index === 0 ? 'eager' : 'lazy'} />
                </SwiperSlide>
              ))}
            </Swiper>

            <div className={styles.floatCard}>
              <strong>10,000+</strong>
              <span>Designer Fabric Collections</span>
            </div>
          </div>
        </motion.div>
      </div>

      <a href="#brands" className={styles.scroll} aria-label="Scroll down">
        <span />
        <ArrowDown size={14} />
      </a>
    </section>
  )
}
