import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa'
import { FileText, Mail, MapPin, Phone } from 'lucide-react'
import { BRANDS, CONTACT, NAV_LINKS } from '../../../data/siteData'
import Button from '../../common/Button/Button'
import logo from '../../../assets/logo-horizontal.png'
import styles from './Footer.module.scss'

const collections = [
  { label: 'Shirting Fabrics', path: '/shirting' },
  { label: 'Suiting Fabrics', path: '/suiting' },
  { label: 'Linen Collection', path: '/catalogue' },
  { label: 'Designer Fabrics', path: '/catalogue' },
  { label: 'New Arrivals', path: '/new-arrivals' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.ornament} aria-hidden />
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <Link to="/" className={styles.logo} aria-label="Bhavani Textile Home">
            <img src={logo} alt="Bhavani Textile" />
          </Link>
          <p>
            Luxury wholesale distributor for shirting, suiting, linen and designer fabric
            rolls — trusted by retailers, tailors, boutiques and garment houses.
          </p>
          <div className={styles.socials}>
            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>
            <a href="#" aria-label="YouTube">
              <FaYoutube />
            </a>
          </div>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Collections</h4>
          <ul>
            {collections.map((item) => (
              <li key={item.label}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Brands</h4>
          <ul>
            {BRANDS.slice(0, 6).map((brand) => (
              <li key={brand}>
                <Link to="/brands">{brand}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul className={styles.contact}>
            <li>
              <MapPin size={16} />
              <span>
                {CONTACT.addressLines.map((line) => (
                  <em key={line}>{line}</em>
                ))}
              </span>
            </li>
            <li>
              <Phone size={16} />
              <span className={styles.phoneLinks}>
                {CONTACT.phones.map((item, index) => (
                  <span key={item.href}>
                    {index > 0 && <>, </>}
                    <a href={item.href}>{item.label}</a>
                  </span>
                ))}
              </span>
            </li>
            <li>
              <Mail size={16} />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <FileText size={16} />
              <span>GST: {CONTACT.gst}</span>
            </li>
          </ul>
          <div className={styles.enquire}>
            <Button to="/contact" size="sm" variant="gold">
              Enquire Now
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p>
            © {new Date().getFullYear()} Bhavani Textile. All rights reserved. | GST:{' '}
            {CONTACT.gst}
          </p>
          <div className={styles.legal}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
