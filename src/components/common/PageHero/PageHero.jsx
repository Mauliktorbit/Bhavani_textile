import { motion } from 'framer-motion'
import styles from './PageHero.module.scss'

export default function PageHero({ title, subtitle, image }) {
  return (
    <section className={styles.hero}>
      <div
        className={styles.bg}
        style={{
          backgroundImage: `linear-gradient(120deg, rgba(250,246,240,0.94), rgba(74,13,31,0.42)), url(${image})`,
        }}
      />
      <div className={`container ${styles.content}`}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Bhavani Textile
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
          >
            {subtitle}
          </motion.span>
        )}
      </div>
    </section>
  )
}
