import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { GALLERY } from '../../../data/siteData'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import LazyImage from '../../common/LazyImage/LazyImage'
import { useReveal } from '../../../hooks/useReveal'
import styles from './Gallery.module.scss'

function GalleryItem({ item, index, onOpen }) {
  const ref = useReveal({ y: 30, scale: 0.98, delay: (index % 3) * 0.06 })

  return (
    <button
      type="button"
      className={`${styles.item} ${item.tall ? styles.tall : ''}`}
      ref={ref}
      onClick={() => onOpen(item)}
    >
      <LazyImage src={item.image} alt={item.title} zoom />
      <span className={styles.caption}>{item.title}</span>
    </button>
  )
}

export default function Gallery() {
  const [active, setActive] = useState(null)

  return (
    <section className="section" id="gallery">
      <div className="container">
        <SectionHeading
          align="center"
          label="Visuals"
          title="Fabric Gallery"
          subtitle="A glimpse into our warehouse, fabric rolls, and design samples."
        />
        <div className={styles.masonry}>
          {GALLERY.map((item, index) => (
            <GalleryItem key={item.id} item={item} index={index} onOpen={setActive} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className={styles.lightboxInner}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={active.image} alt={active.title} />
              <p>{active.title}</p>
              <button
                type="button"
                className={styles.close}
                onClick={() => setActive(null)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
