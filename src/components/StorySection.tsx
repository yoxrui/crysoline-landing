import { useEffect, useRef, useState } from 'react'

const SF   = "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"
const MONO = "'Consolas', 'SF Mono', 'Fira Code', monospace"

function useIsMobile() {
  const [mobile, setMobile] = useState(() => window.innerWidth < 768)
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768)
    window.addEventListener('resize', check, { passive: true })
    return () => window.removeEventListener('resize', check)
  }, [])
  return mobile
}

// i did NOT do this code for the record, ai did so set this as a reminder, i only used ai for some features i imagined in my head..

function parseLine(raw: string): { text: string; cls: string }[] {
  const tokens: { text: string; cls: string }[] = []
  let rest = raw
  const push = (text: string, cls: string) => tokens.push({ text, cls })
  const KEYWORDS = /^(import|from|def|if|else|elif|return|raise|for|in|not|and|or|True|False|None|class|with|as|try|except)\b/
  const BUILTINS = /^(print|len|str|int|list|dict|requests|BeautifulSoup|Exception|soup|eps|r|url|data|episodes|result)\b/
  const STRING   = /^(["'])(?:(?!\1)[^\\]|\\.)*\1/
  const COMMENT  = /^#.*/
  const NUMBER   = /^\d+/
  const PUNCT    = /^[()[\]{},.:=!<>+\-*/&|%^~]+/
  const WS       = /^ +/
  while (rest.length) {
    let m: RegExpMatchArray | null
    if ((m = rest.match(WS)))       { push(m[0], 'ws'); rest = rest.slice(m[0].length); continue }
    if ((m = rest.match(COMMENT)))  { push(m[0], 'cm'); rest = rest.slice(m[0].length); continue }
    if ((m = rest.match(STRING)))   { push(m[0], 'st'); rest = rest.slice(m[0].length); continue }
    if ((m = rest.match(KEYWORDS))) { push(m[0], 'kw'); rest = rest.slice(m[0].length); continue }
    if ((m = rest.match(BUILTINS))) { push(m[0], 'bi'); rest = rest.slice(m[0].length); continue }
    if ((m = rest.match(NUMBER)))   { push(m[0], 'nu'); rest = rest.slice(m[0].length); continue }
    if ((m = rest.match(PUNCT)))    { push(m[0], 'pu'); rest = rest.slice(m[0].length); continue }
    push(rest[0], 'tx'); rest = rest.slice(1)
  }
  return tokens
}

function tokenStyle(cls: string): React.CSSProperties {
  const map: Record<string, React.CSSProperties> = {
    kw: { color: '#569cd6' },
    bi: { color: '#9cdcfe' },
    st: { color: '#ce9178' },
    cm: { color: '#6a9955' },
    nu: { color: '#b5cea8' },
    pu: { color: '#d4d4d4' },
    ws: {},
    tx: { color: '#d4d4d4' },
  }
  return map[cls] ?? { color: '#d4d4d4' }
}

// ─── Frame builder ────────────────────────────────────────────────────────────

// Each entry: lines visible + whether intellisense errors are shown + run state
type FrameState = {
  lines: string[]
  errors: number[]
  showRun: boolean
  ran: boolean
  crashed: boolean
}

const FINAL_LINES = [
  `import requests`,
  `from bs4 import BeautifulSoup`,
  ``,
  `# fetch episode list — pray the layout didn't change`,
  `url = "https://some-anime-site.com/anime/one-piece/episodes"`,
  `r = requests.get(url)`,
  ``,
  `if r.status_code != 200:`,
  `    raise Exception("site down again")`,
  ``,
  `soup = BeautifulSoup(r.text, "html.parser")`,
  `eps  = soup.find_all("div", class_="ep-item-v3")`,
  ``,
  `# TODO: site B uses different class names`,
  `# TODO: site C requires a login cookie`,
  `# TODO: why is eps empty now`,
  ``,
  `result = []`,
  `for ep in eps:`,
  `    data = ep.find("span", class_="title")`,
  `    if not data:`,
  `        continue  # layout changed again`,
  `    result.append(data.text.strip())`,
]

const ERROR_LINES = [5, 11, 19, 21]

function buildFrames(): FrameState[] {
  const frames: FrameState[] = []
  const current: string[] = []

  const f = (
    lines: string[],
    errors: number[] = [],
    showRun = false,
    ran = false,
    crashed = false,
  ): FrameState => ({ lines: [...lines], errors, showRun, ran, crashed })

  for (const line of FINAL_LINES) {
    for (let i = 1; i <= line.length; i++) {
      frames.push(f([...current, line.slice(0, i)]))
    }
    current.push(line)
    for (let p = 0; p < 3; p++) frames.push(f(current))
  }

  for (let p = 0; p < 10; p++) frames.push(f(current))
  for (let p = 0; p < 10; p++) frames.push(f(current, [5]))
  for (let p = 0; p < 10; p++) frames.push(f(current, [5, 11]))
  for (let p = 0; p < 10; p++) frames.push(f(current, [5, 11, 19]))
  for (let p = 0; p < 15; p++) frames.push(f(current, ERROR_LINES))

  const withTodos = [...current]
  for (let p = 0; p < 6; p++) frames.push(f(withTodos, ERROR_LINES))
  const s1 = withTodos.filter((_, i) => i !== 15)
  for (let p = 0; p < 4; p++) frames.push(f(s1, ERROR_LINES))
  const s2 = s1.filter((_, i) => i !== 14)
  for (let p = 0; p < 4; p++) frames.push(f(s2, ERROR_LINES))
  const s3 = s2.filter((_, i) => i !== 13)
  for (let p = 0; p < 4; p++) frames.push(f(s3, ERROR_LINES))

  const replacement = `# still broken — eps is empty`
  const base = [...s3]
  base.splice(13, 0, '')
  for (let p = 0; p < 4; p++) frames.push(f(base, ERROR_LINES))
  for (let i = 1; i <= replacement.length; i++) {
    const snap = [...base]; snap[13] = replacement.slice(0, i)
    frames.push(f(snap, ERROR_LINES))
  }
  const afterReplace = [...base]; afterReplace[13] = replacement

  for (let p = 0; p < 20; p++) frames.push(f(afterReplace, ERROR_LINES, true))

  for (let p = 0; p < 8; p++) frames.push(f(afterReplace, ERROR_LINES, false, true))

  for (let p = 0; p < 40; p++) frames.push(f(afterReplace, ERROR_LINES, false, true, true))

  return frames
}

const FRAMES = buildFrames()
const TOTAL_FRAMES = FRAMES.length

// ─── VS Code Editor component ─────────────────────────────────────────────────

function VSCodeEditor({ frame, mobile = false }: { frame: number; mobile?: boolean }) {
  const state = FRAMES[Math.min(frame, FRAMES.length - 1)]
  const { lines, errors, showRun, ran, crashed } = state

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <p style={{
        fontFamily: MONO,
        fontSize: 11,
        color: '#fff',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        marginBottom: 10,
        marginTop: 0,
      }}>
        Your POV:
      </p>

      <div style={{
        width: '100%',
        borderRadius: 10,
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 24px 80px rgba(0,0,0,0.7)',
        fontFamily: MONO,
        fontSize: mobile ? 11 : 13,
        lineHeight: '21px',
        background: '#1e1e1e',
        position: 'relative',
      }}>

        <div style={{
          background: '#323233',
          padding: '0 14px',
          height: 36,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          borderBottom: '1px solid #252526',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', gap: 6, marginRight: 8 }}>
            {['#ff5f57','#febc2e','#28c840'].map(c => (
              <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'stretch', height: '100%' }}>
            <div style={{
              padding: '0 16px',
              display: 'flex', alignItems: 'center',
              background: '#1e1e1e',
              borderTop: '1px solid #007acc',
              borderRight: '1px solid #252526',
              fontSize: 12,
              color: 'rgba(255,255,255,0.85)',
              gap: 7,
            }}>
              <span style={{ fontSize: 11 }}>🐍</span>
              scraper.py
              {errors.length > 0 && (
                <span style={{
                  marginLeft: 4,
                  width: 16, height: 16,
                  borderRadius: '50%',
                  background: '#f14c4c',
                  fontSize: 10, fontWeight: 700,
                  color: '#fff',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {errors.length}
                </span>
              )}
            </div>
          </div>

          {showRun && (
            <div style={{
              marginLeft: 'auto',
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '4px 10px',
              background: 'rgba(40,200,80,0.12)',
              border: '1px solid rgba(40,200,80,0.3)',
              borderRadius: 5,
              cursor: 'pointer',
              fontSize: 11,
              color: '#4ade80',
              fontFamily: MONO,
              animation: 'runPulse 1.2s ease-in-out infinite',
            }}>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="#4ade80">
                <polygon points="2,1 9,5 2,9" />
              </svg>
              Run
            </div>
          )}

          {ran && !crashed && (
            <div style={{
              marginLeft: 'auto',
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '4px 10px',
              fontSize: 11,
              color: 'rgba(255,255,255,0.4)',
              fontFamily: MONO,
            }}>
              <span className="spinner" style={{
                display: 'inline-block',
                width: 10, height: 10,
                border: '2px solid rgba(255,255,255,0.2)',
                borderTopColor: '#fff',
                borderRadius: '50%',
              }} />
              Running…
            </div>
          )}
        </div>

        <div style={{
          display: 'flex',
          background: '#1e1e1e',
          height: mobile ? 220 : 340,
          overflow: 'hidden',
          position: 'relative',
        }}>
          <div style={{
            width: 44,
            background: '#1e1e1e',
            borderRight: '1px solid rgba(255,255,255,0.04)',
            paddingTop: 10,
            flexShrink: 0,
            userSelect: 'none',
          }}>
            {lines.map((_, i) => (
              <div key={i} style={{
                height: 21,
                paddingRight: 10,
                textAlign: 'right',
                fontSize: 12,
                color: errors.includes(i) ? '#f14c4c' : '#858585',
                lineHeight: '21px',
              }}>
                {i + 1}
              </div>
            ))}
          </div>

          <div style={{
            flex: 1,
            paddingTop: 10,
            paddingLeft: 16,
            overflowX: 'hidden',
            overflowY: 'hidden',
            position: 'relative',
          }}>
            {lines.map((rawLine, i) => {
              const toks = parseLine(rawLine)
              const hasError = errors.includes(i)
              return (
                <div key={i} style={{
                  height: 21,
                  lineHeight: '21px',
                  whiteSpace: 'pre',
                  display: 'flex',
                  alignItems: 'center',
                  position: 'relative',
                  background: hasError ? 'rgba(241,76,76,0.06)' : 'transparent',
                }}>
                  {toks.map((tok, j) => (
                    <span key={j} style={{
                      ...tokenStyle(tok.cls),
                      textDecoration: hasError ? 'underline wavy #f14c4c' : 'none',
                      textUnderlineOffset: '3px',
                    }}>
                      {tok.text}
                    </span>
                  ))}
                  {i === lines.length - 1 && !showRun && !ran && (
                    <span className="vscode-cursor" style={{
                      display: 'inline-block',
                      width: 2, height: 14,
                      background: '#aeafad',
                      verticalAlign: 'middle',
                      marginLeft: 1,
                    }} />
                  )}
                  {hasError && i === errors[0] && errors.length >= 2 && (
                    <div style={{
                      position: 'absolute',
                      left: 0, top: 22,
                      zIndex: 10,
                      background: '#252526',
                      border: '1px solid #454545',
                      borderRadius: 4,
                      padding: '4px 10px',
                      fontSize: 11,
                      color: '#f14c4c',
                      whiteSpace: 'nowrap',
                      pointerEvents: 'none',
                      display: 'flex', alignItems: 'center', gap: 6,
                      boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                    }}>
                      <span>⚠</span>
                      <span style={{ color: '#d4d4d4' }}>
                        AttributeError: <span style={{ color: '#f14c4c' }}>'NoneType'</span> has no attribute <span style={{ color: '#ce9178' }}>'find_all'</span>
                      </span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Problems bar — shows error count */}
        {errors.length > 0 && (
          <div style={{
            borderTop: '1px solid #252526',
            background: '#1e1e1e',
            padding: '4px 14px',
            display: 'flex', alignItems: 'center', gap: 10,
            fontSize: 11,
            color: 'rgba(255,255,255,0.45)',
            fontFamily: MONO,
          }}>
            <span style={{ color: '#f14c4c', display: 'flex', alignItems: 'center', gap: 4 }}>
              <svg width="11" height="11" viewBox="0 0 16 16" fill="#f14c4c">
                <circle cx="8" cy="8" r="7" stroke="#f14c4c" strokeWidth="1.5" fill="none"/>
                <text x="8" y="12" textAnchor="middle" fontSize="10" fill="#f14c4c">✕</text>
              </svg>
              {errors.length} error{errors.length > 1 ? 's' : ''}
            </span>
            <span>PROBLEMS</span>
          </div>
        )}

        {/* Status bar */}
        <div style={{
          background: errors.length > 0 ? '#a1260d' : '#007acc',
          height: 22,
          display: 'flex', alignItems: 'center',
          padding: '0 12px',
          fontSize: 11,
          color: 'rgba(255,255,255,0.9)',
          justifyContent: 'space-between',
          transition: 'background 0.4s ease',
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {errors.length > 0 && <span>⚠ {errors.length} errors</span>}
            {errors.length === 0 && <span>main</span>}
          </span>
          <span>Python 3.11</span>
        </div>

        {/* ── Crash overlay ── */}
        {crashed && (
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(10,10,12,0.82)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            borderRadius: 10,
            animation: 'fadeInOverlay 0.4s ease both',
            zIndex: 20,
          }}>
            {/* Terminal error output */}
            <div style={{
              width: '80%',
              background: '#0d0d0d',
              border: '1px solid rgba(241,76,76,0.3)',
              borderRadius: 6,
              padding: '10px 14px',
              fontFamily: MONO,
              fontSize: 11,
              marginBottom: 12,
            }}>
              <div style={{ color: '#858585', marginBottom: 4 }}>$ python scraper.py</div>
              <div style={{ color: '#f14c4c' }}>Traceback (most recent call last):</div>
              <div style={{ color: '#f14c4c', paddingLeft: 8 }}>File "scraper.py", line 6</div>
              <div style={{ color: '#f14c4c', paddingLeft: 8 }}>AttributeError: 'NoneType'</div>
            </div>

            <p style={{
              fontFamily: SF,
              fontSize: 'clamp(1rem, 2vw, 1.4rem)',
              fontWeight: 600,
              color: '#fff',
              margin: 0,
              letterSpacing: '-0.02em',
              textAlign: 'center',
            }}>
              Fuck this shit, I'm gonna do something else
            </p>
            <p style={{
              fontFamily: MONO,
              fontSize: 11,
              color: 'rgba(255,255,255,0.3)',
              margin: 0,
            }}>
              — every developer, eventually
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Main sticky section ──────────────────────────────────────────────────────

export default function StorySection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const isMobile = useIsMobile()

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollableHeight = el.offsetHeight - window.innerHeight
      if (scrollableHeight <= 0) return
      const p = Math.max(0, Math.min(1, -rect.top / scrollableHeight))
      setProgress(p)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Text starts centered, slides left as editor enters (0.15 → 0.30)
  // On mobile we skip the side-by-side and just fade/show vertically
  const textShift     = isMobile ? 0 : Math.max(0, Math.min(1, (progress - 0.15) / 0.15)) * 0.45
  const editorOpacity = isMobile
    ? Math.max(0, Math.min(1, (progress - 0.18) / 0.14))
    : Math.max(0, Math.min(1, (progress - 0.22) / 0.16))
  const editorSlide   = isMobile ? 1 : Math.max(0, Math.min(1, (progress - 0.22) / 0.16))

  // Typing frames: progress 0.28 → 0.86
  const frameProgress = Math.max(0, Math.min(1, (progress - 0.28) / 0.58))
  const frameIndex    = Math.floor(frameProgress * (TOTAL_FRAMES - 1))

  // Blur-out + "don't worry" text: progress 0.88 → 1.0
  const blurProgress    = Math.max(0, Math.min(1, (progress - 0.88) / 0.12))
  const sceneBlur       = blurProgress * 12
  const sceneDim        = 1 - blurProgress * 0.6
  const reassureOpacity = Math.max(0, Math.min(1, (progress - 0.92) / 0.08))

  return (
    <>
      <div
        ref={sectionRef}
        style={{
          position: 'relative',
          height: '420vh',
          background: '#000',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}>
          {/* Scene that blurs out */}
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: isMobile ? 'flex-start' : 'center',
            justifyContent: 'center',
            filter: `blur(${sceneBlur}px)`,
            opacity: sceneDim,
            transition: 'filter 0.04s linear, opacity 0.04s linear',
            paddingTop: isMobile ? 80 : 0,
          }}>
            {isMobile ? (
              // Mobile: text on top, editor below
              <div style={{
                width: '100%',
                padding: '0 24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 32,
              }}>
                <p style={{
                  fontFamily: SF,
                  fontSize: 'clamp(1.3rem, 5vw, 1.8rem)',
                  fontWeight: 400,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.3,
                  color: '#fff',
                  margin: 0,
                  textAlign: 'center',
                }}>
                  Struggling to build a scraper that actually works?
                </p>
                <div style={{
                  width: '100%',
                  opacity: editorOpacity,
                  transition: 'opacity 0.04s linear',
                }}>
                  <VSCodeEditor frame={frameIndex} mobile />
                </div>
              </div>
            ) : (
              // hs
              <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: 1160,
                padding: '0 48px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <div style={{
                  position: 'relative',
                  zIndex: 2,
                  transform: `translateX(calc(${textShift * -26}vw))`,
                  transition: 'transform 0.04s linear',
                  maxWidth: 480,
                  width: '100%',
                  textAlign: textShift > 0.5 ? 'left' : 'center',
                }}>
                  <p style={{
                    fontFamily: SF,
                    fontSize: 'clamp(1.5rem, 2.6vw, 2.4rem)',
                    fontWeight: 400,
                    letterSpacing: '-0.025em',
                    lineHeight: 1.3,
                    color: '#fff',
                    margin: 0,
                  }}>
                    Struggling to build a scraper that actually works?
                  </p>
                </div>

                <div style={{
                  position: 'absolute',
                  right: 48,
                  width: '50%',
                  maxWidth: 540,
                  opacity: editorOpacity,
                  transform: `translateX(${(1 - editorSlide) * 50}px)`,
                  transition: 'opacity 0.04s linear, transform 0.04s linear',
                  pointerEvents: editorOpacity > 0.05 ? 'auto' : 'none',
                }}>
                  <VSCodeEditor frame={frameIndex} />
                </div>
              </div>
            )}
          </div>

          {/* somehow fixed this */}
          <p style={{
            position: 'absolute',
            zIndex: 10,
            fontFamily: SF,
            fontSize: 'clamp(1.6rem, 3vw, 2.8rem)',
            fontWeight: 400,
            letterSpacing: '-0.025em',
            lineHeight: 1.3,
            color: '#fff',
            margin: 0,
            textAlign: 'center',
            opacity: reassureOpacity,
            transition: 'opacity 0.04s linear',
            pointerEvents: 'none',
            padding: '0 48px',
          }}>
            Well... don't worry, we got you!
          </p>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        .vscode-cursor { animation: blink 1.1s step-start infinite; }

        @keyframes runPulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.5; }
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .spinner { animation: spin 0.7s linear infinite; }

        @keyframes fadeInOverlay {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </>
  )
}
