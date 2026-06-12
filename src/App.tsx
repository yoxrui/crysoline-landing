import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StorySection from './components/StorySection'
import MeetSection from './components/MeetSection'
import PricingSection from './components/PricingSection'
import Footer from './components/Footer'
import PricingPage from './pages/PricingPage'
import DocsPage from './pages/DocsPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import LoginPage from './pages/LoginPage'

function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(false)
    const t = setTimeout(() => setVisible(true), 20)
    return () => clearTimeout(t)
  }, [location.pathname])

  return (
    <div style={{
      opacity: visible ? 1 : 0,
      transition: 'opacity 0.3s ease',
    }}>
      {children}
    </div>
  )
}

function LandingPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#000' }}>
      <Navbar />
      <Hero />
      <StorySection />
      <MeetSection />
      <PricingSection />
      <Footer />
    </div>
  )
}

export default function App() {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark')
  }, [])

  return (
    <BrowserRouter>
      <PageTransition>
        <Routes>
          <Route path="/"        element={<LandingPage />} />
          <Route path="/home"    element={<LandingPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/docs"    element={<DocsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms"   element={<TermsPage />} />
          <Route path="/about"   element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login"   element={<LoginPage />} />
        </Routes>
      </PageTransition>
    </BrowserRouter>
  )
}
