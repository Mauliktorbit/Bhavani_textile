import {
  Headset,
  MapPin,
  Package,
  ShieldCheck,
} from 'lucide-react'
import { TRUST_POINTS } from '../../../data/siteData'
import styles from './TrustBanner.module.scss'

const ICONS = { Package, MapPin, ShieldCheck, Headset }

export default function TrustBanner() {
  return (
    <section className={styles.banner}>
      <div className={`container ${styles.grid}`}>
        {TRUST_POINTS.map((item) => {
          const Icon = ICONS[item.icon] || Package
          return (
            <div key={item.title} className={styles.item}>
              <span>
                <Icon size={22} strokeWidth={1.6} />
              </span>
              <strong>{item.title}</strong>
            </div>
          )
        })}
      </div>
    </section>
  )
}
