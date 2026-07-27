import styles from './SectionHeading.module.scss'
import { useReveal } from '../../../hooks/useReveal'

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = 'left',
  light = false,
  showDivider = false,
}) {
  const ref = useReveal({ y: 36 })

  return (
    <div
      ref={ref}
      className={`${styles.heading} ${styles[align]} ${light ? styles.light : ''}`}
    >
      {label && <span className="section-label">{label}</span>}
      {title && <h2 className="section-title">{title}</h2>}
      {showDivider && <div className={`divider-gold ${styles.divider}`} />}
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  )
}
