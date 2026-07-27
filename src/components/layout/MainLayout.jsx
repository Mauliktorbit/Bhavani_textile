import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './Navbar/Navbar'
import Footer from './Footer/Footer'
import ScrollProgress from '../common/ScrollProgress/ScrollProgress'
import FloatingButtons from '../common/FloatingButtons/FloatingButtons'
import BackToTop from '../common/BackToTop/BackToTop'

export default function MainLayout() {
  const location = useLocation()

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          className="page-transition"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
      <FloatingButtons />
      <BackToTop />
    </>
  )
}
