import { motion } from 'framer-motion'
import styles from './LoadingScreen.module.scss'
import logo from '../../../assets/logo.png'

export default function LoadingScreen({ visible }) {
  if (!visible && visible !== false) return null

  return (
    <motion.div
      className={styles.loader}
      initial={{ opacity: 1 }}
      animate={{ opacity: visible ? 1 : 0, pointerEvents: visible ? 'auto' : 'none' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ visibility: visible ? 'visible' : 'hidden' }}
    >
      <motion.div
        className={styles.mark}
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <img src={logo} alt="" />
        <motion.div
          className={styles.ring}
          animate={{ rotate: 360 }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>
      <motion.p
        className={styles.brand}
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.5 }}
      >
        Bhavani Textile
      </motion.p>
      <motion.div className={styles.bar}>
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
    </motion.div>
  )
}
