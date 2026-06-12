import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import faviconUrl from '../../favicon.svg'

const SF = "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"

const links = [
  { label: 'Docs',    href: 'https://docs.crysoline.moe', external: true },
  { label: 'About',   href: '/about',                     external: false, mobileHide: true },
  { label: 'Pricing', href: '/#pricing',                  external: false },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 500)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 500)
    window.addEventListener('resize', check, { passive: true })
    return () => window.removeEventListener('resize', check)
  }, [])

  const handleGetStarted = () => {
    navigate('/login')
  }

  return (
    <nav style={{
      position: 'fixed',
      top: scrolled ? 8 : 18,
      left: '50%',
      transform: 'translate3d(-50%, 0, 0)',
      WebkitFontSmoothing: 'antialiased',
      zIndex: 1000,
      width: scrolled ? 'min(480px, calc(100% - 24px))' : 'min(560px, calc(100% - 24px))',
      height: 52,
      padding: '0 16px',
      background: '#1a1a1a',
      border: '1px solid rgba(255,255,255,0.12)',
      borderRadius: 9999,
      boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1rem',
      transition: 'top 0.35s cubic-bezier(0.4, 0, 0.2, 1), width 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
    }}>
      <button
        onClick={() => navigate('/')}
        style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', padding: 0 }}
      >
        <img src={faviconUrl} alt="Crysoline" style={{ width: 28, height: 28 }} />
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {links
          .filter(link => !(isMobile && link.mobileHide))
          .map(link => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              onClick={link.label === 'Pricing' ? (e) => {
                e.preventDefault()
                if (location.pathname === '/') {
                  document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
                } else {
                  navigate('/')
                  setTimeout(() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' }), 300)
                }
              } : link.external ? undefined : (e) => {
                e.preventDefault()
                navigate(link.href)
              }}
              style={{
                fontFamily: SF,
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'rgba(255,255,255,0.6)',
                fontSize: 14, fontWeight: 400,
                padding: '6px 12px',
                letterSpacing: '-0.01em',
                transition: 'color 0.18s ease',
                textDecoration: 'none',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)' }}
            >
              {link.label}
            </a>
          ))}

        <button
          onClick={handleGetStarted}
          style={{
            fontFamily: SF,
            background: 'rgba(255,255,255,0.9)',
            border: 'none',
            borderRadius: 9999,
            cursor: 'pointer',
            color: '#0a0a0f',
            fontSize: 14,
            fontWeight: 600,
            padding: '8px 16px',
            letterSpacing: '-0.01em',
            transition: 'background 0.18s ease',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#fff' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.9)' }}
        >
          Get Started
        </button>
      </div>
    </nav>
  )
}
