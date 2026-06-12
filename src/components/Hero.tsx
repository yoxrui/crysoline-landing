import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import CrysolineLogo from './CrysolineLogo'
import HandwrittenNote from './HandwrittenNote'

type Word = { label: string; gradient: string }

const WORDS: Word[] = [
  { label: 'Anime',        gradient: 'linear-gradient(180deg, #fff 0%, #c084fc 100%)' },
  { label: 'Manga',        gradient: 'linear-gradient(180deg, #fff 0%, #f87171 100%)' },
  { label: 'Hentai',       gradient: 'linear-gradient(180deg, #fff 0%, #f472b6 100%)' },
  { label: 'Light Novels', gradient: 'linear-gradient(180deg, #fff 0%, #60a5fa 100%)' },
  { label: 'Scraped Data', gradient: 'linear-gradient(180deg, #fff 0%, #383838 100%)' },
]

const DURATION = 450
const EASING = 'cubic-bezier(0.4, 0, 0.2, 1)'
const TRANSITION = `${DURATION}ms ${EASING}`
const ITEM_LINE_HEIGHT = 1.1

function VerticalSlider() {
  const [index, setIndex] = useState(0)
  const [widths, setWidths] = useState<number[]>([])
  const measureRefs = useRef<(HTMLSpanElement | null)[]>([])

  useLayoutEffect(() => {
    let raf = 0
    const measure = () => {
      const ws = WORDS.map((_, i) => measureRefs.current[i]?.offsetWidth ?? 0)
      setWidths(prev => {
        if (prev.length === ws.length && prev.every((v, i) => v === ws[i])) return prev
        return ws
      })
    }
    measure()
    document.fonts?.ready.then(measure)
    const onResize = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = requestAnimationFrame(measure)
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('resize', onResize)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    if (widths.length === 0) return
    const id = window.setInterval(() => {
      setIndex(i => (i + 1) % WORDS.length)
    }, 2600)
    return () => window.clearInterval(id)
  }, [widths.length])

  const widthStyle = widths.length > 0 ? `${widths[index] + 6}px` : undefined

  return (
    <span style={{
      position: 'relative',
      display: 'inline-block',
      height: `${ITEM_LINE_HEIGHT}em`,
      lineHeight: ITEM_LINE_HEIGHT,
      verticalAlign: 'baseline',
      perspective: '600px',
      width: widthStyle,
      transition: `width ${TRANSITION}`,
    }}>
      <span aria-hidden style={{
        position: 'absolute', top: 0, left: 0,
        height: 0, visibility: 'hidden', pointerEvents: 'none',
      }}>
        {WORDS.map((w, i) => (
          <span key={w.label} ref={el => { measureRefs.current[i] = el }} style={{
            position: 'absolute', top: 0, left: 0,
            whiteSpace: 'nowrap', fontWeight: 'inherit',
            letterSpacing: 'inherit', fontSize: 'inherit', fontFamily: 'inherit',
          }}>
            {w.label}
          </span>
        ))}
      </span>

      {widths.length === 0 && (
        <span aria-hidden style={{ display: 'inline-block', visibility: 'hidden', whiteSpace: 'nowrap' }}>
          {WORDS[0].label}
        </span>
      )}

      <span style={{
        position: 'absolute', left: 0, top: '0.2em',
        width: '100%', height: '100%', overflow: 'hidden',
      }}>
        <span style={{
          display: 'block',
          transform: `translate3d(0, calc(-${index} * ${ITEM_LINE_HEIGHT}em), 0)`,
          transition: `transform ${TRANSITION}`,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}>
          {WORDS.map((w, i) => {
            const offset = i - index
            const abs = Math.abs(offset)
            const rotateX = Math.max(-90, Math.min(90, offset * 35))
            const opacity = abs > 1 ? 0 : abs === 0 ? 1 : 0.3
            return (
              <span key={w.label} style={{
                display: 'block',
                height: `${ITEM_LINE_HEIGHT}em`,
                lineHeight: ITEM_LINE_HEIGHT,
                whiteSpace: 'nowrap',
                width: 'max-content',
                transform: `rotateX(${rotateX}deg)`,
                opacity,
                transition: `transform ${TRANSITION}, opacity ${Math.round(DURATION * 0.7)}ms ${EASING}`,
                transformOrigin: 'center center',
                background: w.gradient,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                backfaceVisibility: 'hidden',
              }}>
                {w.label}
              </span>
            )
          })}
        </span>
      </span>
    </span>
  )
}

export default function Hero() {
  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 1.5rem',
      overflow: 'hidden',
      gap: 0,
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
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 0,
      }}>
        <div style={{
          transform: 'perspective(900px) rotateX(58deg) rotateZ(-4deg)',
          width: 'min(620px, 90vw)',
          opacity: 0.22,
        }}>
          <CrysolineLogo size={560} color="#fff7e0" />
        </div>
      </div>

      <h1 style={{
        position: 'relative', zIndex: 1,
        fontSize: 'clamp(1.8rem, 4.2vw, 3.4rem)',
        fontWeight: 900,
        letterSpacing: '-0.04em',
        lineHeight: ITEM_LINE_HEIGHT,
        margin: 0,
        color: '#fff',
        whiteSpace: 'nowrap',
        textAlign: 'center',
        animation: 'fadeIn 0.7s ease 0.1s both',
      }}>
        <span style={{ position: 'relative', display: 'inline-block' }}>
          The API for <VerticalSlider />
          <HandwrittenNote
            style={{
              position: 'absolute',
              left: '100%',
              top: '-0.35em',
              marginLeft: '0.45em',
              transform: 'rotate(-9deg)',
              transformOrigin: 'left center',
              fontFamily: "'Caveat', cursive",
              fontSize: '0.4em',
              fontWeight: 500,
              letterSpacing: 0,
              color: 'rgba(255,255,255,0.78)',
              whiteSpace: 'nowrap',
              lineHeight: 1,
              animationDelay: '0.9s',
            }}
          >
            includes{' '}
            <span style={{
              textDecoration: 'underline',
              textDecorationColor: 'rgba(255,255,255,0.6)',
              textDecorationThickness: '1.5px',
              textUnderlineOffset: '2px',
            }}>
              video
            </span>
            !
          </HandwrittenNote>
        </span>
      </h1>

      <p style={{
        position: 'relative', zIndex: 1,
        fontSize: 'clamp(0.95rem, 1.4vw, 1.1rem)',
        color: 'rgba(255,255,255,0.6)',
        maxWidth: 560,
        lineHeight: 1.6,
        fontWeight: 400,
        textAlign: 'center',
        margin: '1.25rem 0 0',
        animation: 'fadeIn 0.7s ease 0.2s both',
      }}>
        Pull anime, manga, and light novel data from a bunch of sources through one simple REST API.
      </p>

      <div style={{
        position: 'relative', zIndex: 1,
        display: 'flex', gap: '0.75rem', flexWrap: 'wrap',
        justifyContent: 'center',
        marginTop: '2rem',
        animation: 'fadeIn 0.7s ease 0.3s both',
      }}>
        <button
          onClick={() => {
            const el = document.getElementById('quick-start')
            el?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="cta-btn cta-primary"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 0,
            background: '#fff', color: '#000',
            padding: '12px 26px', borderRadius: 9999,
            fontSize: 14, fontWeight: 700,
            border: 'none',
            transition: 'all 0.2s ease',
            letterSpacing: '-0.01em',
            cursor: 'pointer',
            overflow: 'hidden',
            maxWidth: '100%',
          }}
        >
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Get Started</span>
          <span className="cta-arrow" style={{
            display: 'inline-block', maxWidth: 0, opacity: 0, overflow: 'hidden',
            transition: 'max-width 0.2s ease, opacity 0.2s ease, margin 0.2s ease',
            marginLeft: 0,
          }}>→</span>
        </button>

        <a
          href="https://docs.crysoline.moe"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-btn cta-secondary"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 0,
            background: 'transparent', color: '#fff',
            padding: '12px 26px', borderRadius: 9999,
            fontSize: 14, fontWeight: 600,
            border: '1px solid rgba(255,255,255,0.22)',
            transition: 'all 0.2s ease',
            letterSpacing: '-0.01em',
            cursor: 'pointer',
            overflow: 'hidden',
            textDecoration: 'none',
          }}
        >
          <span>Explore Docs</span>
          <span className="cta-arrow" style={{
            display: 'inline-block', maxWidth: 0, opacity: 0, overflow: 'hidden',
            transition: 'max-width 0.2s ease, opacity 0.2s ease, margin 0.2s ease',
            marginLeft: 0,
          }}>→</span>
        </a>
      </div>

      <style>{`
        .cta-btn:hover .cta-arrow {
          max-width: 24px !important;
          opacity: 1 !important;
          margin-left: 8px !important;
        }
        .cta-primary:hover {
          background: rgba(255,255,255,0.85) !important;
        }
        .cta-secondary:hover {
          border-color: rgba(255,255,255,0.4) !important;
          background: rgba(255,255,255,0.06) !important;
        }
      `}</style>
    </section>
  )
}
