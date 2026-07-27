import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, Phone, X } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { CONTACT, NAV_LINKS } from '../../../data/siteData'
import Button from '../../common/Button/Button'
import logo from '../../../assets/logo-horizontal.png'
import styles from './Navbar.module.scss'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [collectionsOpen, setCollectionsOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setCollectionsOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          <Link to="/" className={styles.logo} aria-label="Bhavani Textile Home">
            <img src={logo} alt="Bhavani Textile" />
          </Link>

          <nav className={styles.nav} aria-label="Primary">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className={styles.dropdown}
                  onMouseEnter={() => setCollectionsOpen(true)}
                  onMouseLeave={() => setCollectionsOpen(false)}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `${styles.link} ${isActive ? styles.active : ''}`
                    }
                  >
                    {link.label}
                    <ChevronDown size={14} />
                    <span className={styles.indicator} aria-hidden />
                  </NavLink>
                  <AnimatePresence>
                    {collectionsOpen && (
                      <motion.div
                        className={styles.menu}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                      >
                        {link.children.map((child) => (
                          <Link key={child.path + child.label} to={child.path}>
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `${styles.link} ${isActive ? styles.active : ''}`
                  }
                >
                  {link.label}
                  <span className={styles.indicator} aria-hidden />
                </NavLink>
              )
            )}
          </nav>

          <div className={styles.actions}>
            <a
              className={styles.iconBtn}
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={18} />
            </a>
            <a
              className={`${styles.iconBtn} ${styles.phone}`}
              href={CONTACT.phoneHref}
              aria-label="Call"
            >
              <Phone size={17} />
            </a>
            <div className={styles.desktopCta}>
              <Button to="/contact" size="sm" className={styles.enquireBtn}>
                Enquire Now →
              </Button>
            </div>
            <button
              className={styles.menuBtn}
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.aside
            className={styles.mobile}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            >
              {NAV_LINKS.map((link) => (
                <div key={link.label}>
                  <NavLink
                    to={link.path}
                    end={link.path === '/'}
                    className={({ isActive }) =>
                      `${styles.mobileLink} ${isActive ? styles.active : ''}`
                    }
                  >
                    {link.label}
                  </NavLink>
                  {link.children?.map((child) => (
                    <Link key={child.label} to={child.path} className={styles.mobileSub}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              ))}
              <Button to="/contact" className={styles.mobileCta}>
                Enquire Now
              </Button>
            </motion.nav>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
