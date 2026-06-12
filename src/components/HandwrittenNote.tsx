import { useEffect, useRef } from 'react'
import { animate } from 'animejs'

/**
 * Wraps handwritten Caveat text in a span that reveals left-to-right
 * (simulating a pen writing it) once it scrolls into view. Uses anime.js to
 * animate clip-path. State is held on the DOM element via direct style writes
 * so React re-renders never reset what anime.js painted.
 */

//i have 0 clue how this works
export default function HandwrittenNote({
  children,
  style,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  style?: React.CSSProperties
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    el.style.clipPath = 'inset(0 100% 0 0)'
    el.style.setProperty('-webkit-clip-path', 'inset(0 100% 0 0)')

    const start = () => {
      if (startedRef.current) return
      startedRef.current = true
      animate(el, {
        clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'],
        ease: 'cubicBezier(0.45, 0.05, 0.35, 1)',
        duration: 1600,
        delay,
      })
    }

    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { start(); obs.disconnect() } },
      { threshold: 0.1 },
    )
    obs.observe(el)

    const fallback = window.setTimeout(start, 1500 + delay)

    return () => { obs.disconnect(); window.clearTimeout(fallback) }
  }, [delay])

  return (
    <span
      ref={ref}
      className={className}
      style={{
        display: 'inline-block',
        paddingRight: '0.15em',
        ...style,
      }}
    >
      {children}
    </span>
  )
}
