import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation } from 'swiper/modules'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/navigation'
import { NEW_ARRIVALS } from '../../../data/siteData'
import LazyImage from '../../common/LazyImage/LazyImage'
import Button from '../../common/Button/Button'
import styles from './NewArrivals.module.scss'

export default function NewArrivals() {
  return (
    <section className={`section ${styles.section}`} id="new-arrivals">
      <div className={`container ${styles.layout}`}>
        <aside className={styles.panel}>
          <span className={styles.label}>Just In</span>
          <h2>New Arrivals</h2>
          <p>
            Fresh fabric thans and designer wholesale drops from India’s leading textile
            brands — available as fabric rolls only.
          </p>
          <Button to="/new-arrivals" variant="outlineLight">
            View All
          </Button>
        </aside>

        <div className={styles.slider}>
          <div className={styles.nav}>
            <button type="button" className="arrivals-prev" aria-label="Previous">
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="arrivals-next" aria-label="Next">
              <ChevronRight size={18} />
            </button>
          </div>
          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={18}
            slidesPerView={1.15}
            loop
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            navigation={{ prevEl: '.arrivals-prev', nextEl: '.arrivals-next' }}
            breakpoints={{
              640: { slidesPerView: 1.6 },
              900: { slidesPerView: 2.1 },
              1200: { slidesPerView: 2.4 },
            }}
          >
            {NEW_ARRIVALS.map((item) => (
              <SwiperSlide key={item.id}>
                <article className={styles.card}>
                  <span className={styles.ribbon}>NEW</span>
                  <div className={styles.media}>
                    <LazyImage src={item.image} alt={item.name} zoom />
                  </div>
                  <div className={styles.body}>
                    <h3>{item.name}</h3>
                    <p>By {item.brand}</p>
                    <div className={styles.swatches}>
                      {item.colors.map((color) => (
                        <span key={color} style={{ background: color }} />
                      ))}
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
