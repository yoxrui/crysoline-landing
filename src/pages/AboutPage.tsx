import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CrysolineLogo from '../components/CrysolineLogo'

const SF = "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"

const WHAT_WE_DO = [
  {
    icon: '/icons/lots-of-sources.svg',
    title: 'Scrape the good stuff',
    desc: 'We pull anime, manga, and light novel data from a bunch of sources and make it easier to use in one place.',
  },
  {
    icon: '/icons/REST.svg',
    title: 'Build an API people can actually use',
    desc: 'We keep the API clean, practical, and easy to plug into real projects without fighting the docs.',
  },
  {
    icon: '/icons/spec.svg',
    title: 'Keep it usable',
    desc: "We try to keep the data clean enough that developers do not have to spend forever fixing it themselves.",
  },
  {
    icon: '/icons/support.svg',
    title: 'Help other devs ship',
    desc: 'We build this for developers who want access to more scraped data without having to assemble it all manually.',
  },
]

export default function AboutPage() {
  const navigate = useNavigate()
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div style={{ minHeight: '100vh', background: '#000', color: '#fff', fontFamily: SF }}>
      <Navbar />

      <section style={{
        position: 'relative',
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 2rem 80px',
        overflow: 'hidden',
      }}>
        <div aria-hidden style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, height: '85%',
          pointerEvents: 'none', zIndex: 0,
          background: `
            radial-gradient(ellipse 30% 55% at 50% -15%, rgba(255,244,214,0.26) 0%, rgba(255,244,214,0.10) 28%, rgba(255,244,214,0.02) 55%, transparent 75%),
            radial-gradient(ellipse 70% 70% at 50% -30%, rgba(255,244,214,0.10) 0%, rgba(255,244,214,0.02) 45%, transparent 70%),
            linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0) 30%)
          `,
        }} />

        <div aria-hidden style={{
          position: 'absolute',
          inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none', zIndex: 0,
        }}>
          <div style={{ transform: 'perspective(900px) rotateX(58deg) rotateZ(-4deg)', width: 'min(620px, 90vw)', opacity: 0.18 }}>
            <CrysolineLogo size={560} color="#fff7e0" />
          </div>
        </div>

        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 640 }}>
          <h1 style={{
            fontSize: 'clamp(2.4rem, 5vw, 4rem)',
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1.05,
            color: '#fff',
            margin: '0 0 1.25rem',
          }}>
            About Crysoline
          </h1>
          <p style={{
            fontSize: 'clamp(1rem, 1.6vw, 1.15rem)',
            color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.7,
            margin: 0,
          }}>
            We like scraping stuff, building tools, and making anime data easier for developers to get their hands on.
          </p>
        </div>
      </section>

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 2rem 80px' }}>

        <div style={{ marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1rem', color: '#fff' }}>
            Why we built this
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: '1rem' }}>
            We wanted a better way to pull anime, manga, and light novel data without every project having to scrape and stitch everything together from scratch.
          </p>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>
            So we built Crysoline to do the messy (and also fun) part and leave devs with something actually useful.
          </p>
        </div>

        <div style={{ marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1rem', color: '#fff' }}>
            What we care about
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: '1rem' }}>
            Keep the API useful. Keep the data broad. Keep the setup boring in the best way possible so people can get to building quickly.
          </p>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>
            If a developer needs anime data for an app, a dashboard, a bot, or a side project, we want Crysoline to be the easy answer.
          </p>
        </div>

        <div style={{ marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1.5rem', color: '#fff' }}>
            What we actually do
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {WHAT_WE_DO.map(({ icon, title, desc }) => (
              <div
                key={title}
                style={{ padding: '1.5rem', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, transition: 'border-color 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)' }}
              >
                <img
                  src={icon} alt="" draggable={false}
                  style={{ width: 28, height: 28, marginBottom: '1rem', filter: 'brightness(0) invert(1)', opacity: 0.7, userSelect: 'none', pointerEvents: 'none' }}
                />
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: '0.5rem', color: '#fff' }}>{title}</h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '0.75rem', color: '#fff' }}>
            Who this is for
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, margin: 0 }}>
            Developers who want more scraped anime data, less glue code, and a faster way to ship.
          </p>
        </div>

        <div style={{ textAlign: 'center', padding: '2.5rem 0' }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.75rem', color: '#fff' }}>
            Want to build something with it?
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', marginBottom: '1.5rem' }}>
            Check the docs, grab an API key, and start using the data in your next project.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="https://docs.crysoline.moe"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#fff', color: '#000',
                padding: '11px 26px', borderRadius: 9999,
                fontSize: 14, fontWeight: 600, textDecoration: 'none',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.85)' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#fff' }}
            >
              Read the docs
            </a>
            <button
              onClick={() => navigate('/contact')}
              style={{
                background: 'transparent', color: 'rgba(255,255,255,0.7)',
                border: '1px solid rgba(255,255,255,0.18)',
                padding: '11px 26px', borderRadius: 9999,
                fontSize: 14, fontWeight: 600, cursor: 'pointer',
                transition: 'border-color 0.2s, color 0.2s', fontFamily: SF,
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.38)'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }}
            >
              Contact Us
            </button>
          </div>
        </div>

      </div>
      <Footer />
    </div>
  )
}
