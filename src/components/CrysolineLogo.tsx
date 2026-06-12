import { useEffect, useRef } from 'react'
import { animate, svg, stagger } from 'animejs'

//fixed some shit that ai did, somehow motherfucker broke something in this, if your seeing this, dont mind it :)

type Props = {
  size?: number
  color?: string
  // When true, the paths re-animate every time the component remounts
  // (e.g. when the parent toggles a key). Default: animate once on mount.
  animate?: boolean
}

/**
 * Inline favicon (Crysoline logo) — paths are animated with anime.js's
 * `svg.createDrawable` so the strokes draw themselves on mount; circles fade
 * + scale in after the lines complete.
 */
export default function CrysolineLogo({ size = 32, color = '#ffffff', animate: shouldAnimate = true }: Props) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!shouldAnimate || !ref.current) return
    const svgEl = ref.current
    const paths = Array.from(svgEl.querySelectorAll<SVGPathElement>('path'))
    const circles = Array.from(svgEl.querySelectorAll<SVGCircleElement>('circle'))

    // Start state: paths fully un-drawn, circles invisible.
    paths.forEach(p => p.setAttribute('pathLength', '1'))
    circles.forEach(c => {
      c.style.opacity = '0'
      c.style.transform = 'scale(0)'
      c.style.transformOrigin = `${c.getAttribute('cx')}px ${c.getAttribute('cy')}px`
    })

    const drawables = svg.createDrawable(paths)
    const ctrl = animate(drawables, {
      draw: ['0 0', '0 1'],
      ease: 'inOutQuad',
      duration: 1200,
      delay: stagger(45),
    })

    const circlesCtrl = animate(circles, {
      opacity: [0, 1],
      scale: [0, 1],
      duration: 500,
      delay: stagger(35, { start: 700 }),
      ease: 'outBack',
    })

    return () => {
      try { ctrl.pause() } catch { /* noop */ }
      try { circlesCtrl.pause() } catch { /* noop */ }
    }
  }, [shouldAnimate])

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 91 102"
      fill="none"
      aria-label="Crysoline"
      style={{ display: 'block' }}
    >
      {/* Outer "Circle 6" cluster — top-right */}
      <path stroke={color} strokeWidth="2.016" d="M 90.428 42.578 L 77.171 52.209" />
      <path stroke={color} strokeWidth="2.016" d="M 89.959 26.369 L 89.966 43.416" />
      <path stroke={color} strokeWidth="2.016" d="M 76.565 17.187 L 90.372 27.186" />

      {/* "Circle 3" cluster — bottom-left */}
      <path stroke={color} strokeWidth="2.016" d="M 30.849 74.871 L 16.265 82.877" />
      <path stroke={color} strokeWidth="2.013" d="M 17.227 82.873 L 3.911 75.709" />
      <path stroke={color} strokeWidth="2.011" d="M 4.427 66.598 L 4.439 76.594" />

      {/* Connector lines */}
      <path stroke={color} strokeWidth="2.016" d="M 78.122 16.834 L 64.315 26.833" />
      <path stroke={color} strokeWidth="2.272" d="M 77.488 45.696 L 77.480 80.293" />
      <path stroke={color} strokeWidth="2.272" d="M 48.510 82.738 L 48.488 94.731" />
      <path stroke={color} strokeWidth="2.016" d="M 18.309 54.726 L 6.867 62.838" />
      <path stroke={color} strokeWidth="2.272" d="M 17.837 22.393 L 17.829 56.990" />
      <path stroke={color} strokeWidth="2.272" d="M 47.556 4.249 L 47.621 19.101" />
      <path stroke={color} strokeWidth="2.272" d="M 51.286 95.655 L 75.361 82.077" />
      <path stroke={color} strokeWidth="2.272" d="M 45.710 5.136 L 18.349 20.219" />

      {/* Hexagon edges */}
      <path stroke={color} strokeWidth="2.272" d="M 77.488 34.030 L 77.480 68.627" />
      <path stroke={color} strokeWidth="2.272" d="M 47.835 84.287 L 78.073 67.629" />
      <path stroke={color} strokeWidth="2.272" d="M 48.928 84.256 L 17.251 67.277" />
      <path stroke={color} strokeWidth="2.272" d="M 17.838 33.708 L 17.829 68.305" />
      <path stroke={color} strokeWidth="2.272" d="M 47.490 17.905 L 17.243 34.700" />
      <path stroke={color} strokeWidth="2.272" d="M 47.824 18.222 L 78.072 35.017" />

      {/* Nodes */}
      <circle fill={color} cx="76.933" cy="17.600" r="4" />
      <circle fill={color} cx="77.477" cy="81.056" r="4" />
      <circle fill={color} cx="48.559" cy="97.196" r="4" />
      <circle fill={color} cx="4.234"  cy="64.415" r="4" />
      <circle fill={color} cx="17.845" cy="20.185" r="4" />
      <circle fill={color} cx="47.569" cy="4.111"  r="4" />
    </svg>
  )
}
