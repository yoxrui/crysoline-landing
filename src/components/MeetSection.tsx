import { useEffect, useRef, useState } from 'react'

const SF = "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"

const FEATURES = [
  { label: 'Pretty fast',     desc: 'Caching keeps the common stuff quick. Most endpoints still come back in under 50ms.',         icon: '/icons/pretty-fast.svg' },
  { label: 'Keeps running',   desc: 'We watch the service and keep it stable so your app is not dealing with random nonsense.',    icon: '/icons/keeps-running.svg' },
  { label: 'Lots of sources', desc: 'Anime, manga, and light novel data from a bunch of places, all in one API.',                  icon: '/icons/lots-of-sources.svg' },
  { label: 'Simple REST',     desc: 'Clean endpoints, consistent JSON, and no weird hoops to jump through.',                       icon: '/icons/REST.svg' },
  { label: 'Useful metadata', desc: 'Episodes, chapters, sources, and the details people actually need.',                          icon: '/icons/metadata.svg' },
  { label: 'One interface',   desc: 'Dozens of sources behind the same format. Swap providers with a query param if you need to.', icon: '/icons/one-interface.svg' },
]

const FULL_TEXT   = 'Meet Crysoline, an all-in-one API/Scraper that you hungry developers need!'
const RETYPE      = 'But Why?'
const TOTAL_CHARS = FULL_TEXT.length + RETYPE.length

function useIsMobile() {
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768)
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768)
    window.addEventListener('resize', check, { passive: true })
    return () => window.removeEventListener('resize', check)
  }, [])
  return mobile
}

export default function MeetSection() {
  const ref      = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const isMobile = useIsMobile()

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const sh = el.offsetHeight - window.innerHeight
      if (sh <= 0) return
      setProgress(Math.max(0, Math.min(1, -rect.top / sh)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const typeP   = Math.max(0, Math.min(1, (progress - 0.08) / 0.42))
  const charIdx = Math.floor(typeP * TOTAL_CHARS)

  const displayed = charIdx <= FULL_TEXT.length
    ? FULL_TEXT.slice(0, FULL_TEXT.length - charIdx)
    : RETYPE.slice(0, charIdx - FULL_TEXT.length)

  const isDone     = charIdx >= TOTAL_CHARS
  const showCursor = !isDone

  const growP         = Math.max(0, Math.min(1, (progress - 0.50) / 0.15))
  const effectiveGrow = isDone ? growP : 0
  const fontSize      = 2.4 + effectiveGrow * 4.6
  const slideP        = Math.max(0, Math.min(1, (progress - 0.65) / 0.13))
  const showFeatures  = slideP > 0
  const feat = (i: number) => Math.max(0, Math.min(1, (progress - (0.74 + i * 0.04)) / 0.06))

  const mobileSlideUp      = Math.max(0, Math.min(1, (progress - 0.50) / 0.15))
  const mobileShowFeatures = progress > 0.60
  const mobileFeat = (i: number) => Math.max(0, Math.min(1, (progress - (0.62 + i * 0.06)) / 0.08))

  const cursor = (
    <span
      aria-hidden
      style={{
        display: 'inline-block', width: 2, height: '0.8em',
        background: '#fff', marginLeft: 3, verticalAlign: 'middle',
        animation: 'meetBlink 0.8s step-start infinite',
        userSelect: 'none', pointerEvents: 'none',
      }}
    />
  )

  return (
    <div
      ref={ref}
      style={{ position: 'relative', height: '380vh', background: '#000', borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div style={{
        position: 'sticky', top: 0, height: '100vh', overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>

        {isMobile ? (
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
            <div style={{
              position: 'absolute',
              left: 24, right: 24,
              top: `calc(${(1 - mobileSlideUp) * 50}vh + ${mobileSlideUp * 80}px - ${(1 - mobileSlideUp) * 1.5}rem)`,
              transition: 'top 0.04s linear',
              textAlign: 'center',
              userSelect: 'none',
            }}>
              <p style={{
                fontFamily: SF,
                fontSize: isDone ? '2rem' : 'clamp(1.4rem, 4vw, 2rem)',
                fontWeight: isDone ? 700 : 400,
                letterSpacing: isDone ? '-0.04em' : '-0.025em',
                lineHeight: 1.15,
                color: '#fff',
                margin: 0,
                textAlign: 'center',
                transition: 'font-size 0.04s linear, font-weight 0.15s ease',
              }}>
                {displayed || '\u00A0'}
                {showCursor && cursor}
              </p>
            </div>

            {mobileShowFeatures && (
              <div style={{
                position: 'absolute',
                left: 24, right: 24,
                top: 'calc(80px + 2.4rem + 24px)',
                display: 'flex', flexDirection: 'column', gap: 20,
              }}>
                {FEATURES.map((f, i) => {
                  const op = mobileFeat(i)
                  return (
                    <div key={f.label} style={{
                      display: 'flex', alignItems: 'flex-start', gap: 12,
                      opacity: op,
                      transform: `translateY(${(1 - op) * 12}px)`,
                      transition: 'opacity 0.04s linear, transform 0.04s linear',
                    }}>
                      <img
                        src={f.icon} alt=""
                        draggable={false}
                        style={{ width: 20, height: 20, flexShrink: 0, marginTop: 2, filter: 'brightness(0) invert(1)', opacity: 0.75, userSelect: 'none', pointerEvents: 'none' }}
                      />
                      <div>
                        <p style={{ fontFamily: SF, fontSize: '0.9rem', fontWeight: 600, color: '#fff', margin: '0 0 2px', lineHeight: 1.3 }}>{f.label}</p>
                        <p style={{ fontFamily: SF, fontSize: 12, color: 'rgba(255,255,255,0.45)', margin: 0, lineHeight: 1.55 }}>{f.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        ) : (
          <div style={{
            width: '100%', maxWidth: 1100, padding: '0 56px',
            display: 'flex', alignItems: 'center', gap: 64,
            position: 'relative',
          }}>
            <div style={{
              flex: showFeatures ? '0 0 auto' : '1 1 auto',
              display: 'flex',
              justifyContent: showFeatures ? 'flex-start' : 'center',
              transform: showFeatures ? `translateX(${(1 - slideP) * 22}vw)` : 'none',
              transition: 'transform 0.04s linear',
              maxWidth: showFeatures ? 420 : '100%',
              userSelect: 'none',
            }}>
              <p style={{
                fontFamily: SF,
                fontSize: `${fontSize}rem`,
                fontWeight: isDone ? 700 : 400,
                letterSpacing: isDone ? '-0.04em' : '-0.025em',
                lineHeight: 1.1,
                color: '#fff',
                margin: 0,
                textAlign: showFeatures ? 'left' : 'center',
                whiteSpace: isDone ? 'nowrap' : 'normal',
                maxWidth: isDone ? 'none' : 620,
                willChange: 'font-size',
              }}>
                {displayed || '\u00A0'}
                {showCursor && cursor}
              </p>
            </div>

            {showFeatures && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 26, minWidth: 0 }}>
                {FEATURES.map((f, i) => {
                  const op    = feat(i)
                  const align = i % 2 === 0 ? 'left' : 'right'
                  const dx    = (1 - op) * (align === 'left' ? -28 : 28)
                  return (
                    <div key={f.label} style={{
                      display: 'flex', alignItems: 'flex-start', gap: 14,
                      opacity: op,
                      transform: `translateX(${dx}px)`,
                      transition: 'opacity 0.04s linear, transform 0.04s linear',
                      justifyContent: align === 'left' ? 'flex-start' : 'flex-end',
                    }}>
                      {align === 'right' && (
                        <div style={{ flex: 1, textAlign: 'right' }}>
                          <p style={{ fontFamily: SF, fontSize: '0.95rem', fontWeight: 600, letterSpacing: '-0.015em', color: '#fff', margin: '0 0 3px', lineHeight: 1.3 }}>{f.label}</p>
                          <p style={{ fontFamily: SF, fontSize: 13, color: 'rgba(255,255,255,0.45)', margin: 0, lineHeight: 1.6, maxWidth: 280, marginLeft: 'auto' }}>{f.desc}</p>
                        </div>
                      )}
                      <img
                        src={f.icon} alt=""
                        draggable={false}
                        style={{ width: 22, height: 22, flexShrink: 0, marginTop: 2, filter: 'brightness(0) invert(1)', opacity: 0.8, userSelect: 'none', pointerEvents: 'none' }}
                      />
                      {align === 'left' && (
                        <div>
                          <p style={{ fontFamily: SF, fontSize: '0.95rem', fontWeight: 600, letterSpacing: '-0.015em', color: '#fff', margin: '0 0 3px', lineHeight: 1.3 }}>{f.label}</p>
                          <p style={{ fontFamily: SF, fontSize: 13, color: 'rgba(255,255,255,0.45)', margin: 0, lineHeight: 1.6, maxWidth: 280 }}>{f.desc}</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

      </div>

      <style>{`
        @keyframes meetBlink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </div>
  )
}
