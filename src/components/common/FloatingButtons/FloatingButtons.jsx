import { Link } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { CONTACT } from '../../../data/siteData'
import styles from './FloatingButtons.module.scss'

export default function FloatingButtons() {
  return (
    <div className={styles.wrap}>
      <Link className={`${styles.btn} ${styles.catalogue}`} to="/catalogue" aria-label="Catalogue">
        <FileText size={18} />
        <span>Catalogue</span>
      </Link>
      <a
        className={`${styles.btn} ${styles.whatsapp}`}
        href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
          'Hello Bhavani Textile, I would like to enquire about wholesale fabric.'
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp enquiry"
      >
        <FaWhatsapp size={20} />
        <span>WhatsApp</span>
      </a>
    </div>
  )
}
