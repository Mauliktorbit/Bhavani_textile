import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { Quote, Star } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/pagination'
import { TESTIMONIALS } from '../../../data/siteData'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import styles from './Testimonials.module.scss'

export default function Testimonials() {
  return (
    <section className="section section--light" id="testimonials">
      <div className="container">
        <SectionHeading
          align="center"
          label="Trust"
          title="What Our Dealers Say"
          subtitle="Voices from retailers, manufacturers, and fabric partners."
          showDivider
        />
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          loop
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1100: { slidesPerView: 3 },
          }}
          className={styles.swiper}
        >
          {TESTIMONIALS.map((item) => (
            <SwiperSlide key={item.id}>
              <article className={styles.card}>
                <Quote className={styles.quote} size={28} strokeWidth={1.5} />
                <div className={styles.stars}>
                  {Array.from({ length: item.rating || 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p>“{item.quote}”</p>
                <div className={styles.author}>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
