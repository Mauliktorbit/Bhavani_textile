import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import { BRANDS } from '../../../data/siteData'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import Button from '../../common/Button/Button'
import styles from './Brands.module.scss'

export default function Brands() {
  return (
    <section className="section" id="brands">
      <div className="container">
        <SectionHeading
          align="center"
          label="Trusted Partners"
          title="Brands We Deal In"
          showDivider
        />
        <Swiper
          modules={[Autoplay]}
          spaceBetween={18}
          slidesPerView={2.2}
          loop
          autoplay={{ delay: 2200, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 3.2 },
            900: { slidesPerView: 4.2 },
            1200: { slidesPerView: 5.2 },
          }}
          className={styles.swiper}
        >
          {BRANDS.map((brand) => (
            <SwiperSlide key={brand}>
              <article className={styles.card}>
                <span>{brand}</span>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className={styles.cta}>
          <Button to="/brands" variant="primary">
            View All Brands
          </Button>
        </div>
      </div>
    </section>
  )
}
