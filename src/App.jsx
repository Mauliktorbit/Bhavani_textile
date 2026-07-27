import { useEffect, useState, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useLenis } from './hooks/useLenis'
import LoadingScreen from './components/common/LoadingScreen/LoadingScreen'
import MainLayout from './components/layout/MainLayout'
import Home from './pages/Home/Home'

const AboutPage = lazy(() => import('./pages/About/AboutPage'))
const CollectionPage = lazy(() => import('./pages/Collection/CollectionPage'))
const NewArrivalsPage = lazy(() => import('./pages/NewArrivals/NewArrivalsPage'))
const WholesalePage = lazy(() => import('./pages/Wholesale/WholesalePage'))
const GalleryPage = lazy(() => import('./pages/Gallery/GalleryPage'))
const ContactPage = lazy(() => import('./pages/Contact/ContactPage'))
const BrandsPage = lazy(() => import('./pages/Brands/BrandsPage'))

function PageFallback() {
  return (
    <div
      style={{
        minHeight: '50vh',
        display: 'grid',
        placeItems: 'center',
        color: '#4A0D1F',
        fontFamily: 'Cinzel, serif',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
      }}
    >
      Loading…
    </div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  useLenis()

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <BrowserRouter>
      <LoadingScreen visible={loading} />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="brands" element={<BrandsPage />} />
            <Route
              path="shirting"
              element={
                <CollectionPage
                  title="Shirting Collection"
                  subtitle="Premium cotton, linen, checks, and designer shirting fabric rolls."
                  image="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1600&q=80"
                  filter="Wholesale Shirting Fabrics"
                />
              }
            />
            <Route
              path="suiting"
              element={
                <CollectionPage
                  title="Suiting Collection"
                  subtitle="Executive wool blends and formal weaves for tailored suiting."
                  image="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=80"
                  filter="Wholesale Suiting Fabrics"
                />
              }
            />
            <Route
              path="catalogue"
              element={
                <CollectionPage
                  title="Fabric Catalogue"
                  subtitle="Browse our wholesale catalogue of shirting, suiting, and designer fabrics."
                  image="https://images.unsplash.com/photo-1558171813-4c088a50545a?auto=format&fit=crop&w=1600&q=80"
                  filter="Complete Fabric Catalogue"
                />
              }
            />
            <Route path="new-arrivals" element={<NewArrivalsPage />} />
            <Route path="wholesale" element={<WholesalePage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="contact" element={<ContactPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
