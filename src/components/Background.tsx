import { useEffect, useRef, useState } from 'react'

// A cloud of data points and the curve that fits them.
// The picture is 1440 wide and 800 tall. y = 0 is the top.

// The height of the curve at any x: low on the left, high on the right.
function curve(x: number) {
  return 700 - 570 / (1 + Math.exp((1010 - x) / 120))
}

// 170 random dots near the curve. They get closer to it as x grows.
const dots = Array.from({ length: 170 }, () => {
  const x = Math.random() * 1440
  const distance = 30 + (1440 - x) * 0.13
  const y = curve(x) + (Math.random() - 0.5) * 2 * distance
  return { x, y, size: 2 + Math.random() * 4 }
})

// Join many small points into one line: "M0,700L20,699L40,698..."
const line = 'M' + Array.from({ length: 73 }, (_, i) => `${i * 20},${curve(i * 20)}`).join('L')

// How far a dot moves away from the mouse. Far away dots don't move at all.
const reach = 150
function push(dot: { x: number; y: number }, mouse: { x: number; y: number }) {
  const dx = dot.x - mouse.x
  const dy = dot.y - mouse.y
  const distance = Math.hypot(dx, dy) || 1
  const strength = Math.max(0, reach - distance) / distance
  return `translate(${dx * strength}px, ${dy * strength}px)`
}

export default function Background() {
  const picture = useRef<SVGSVGElement>(null)
  // Where the mouse is, in picture units. It starts far outside the picture.
  const [mouse, setMouse] = useState({ x: -999, y: -999 })

  // useEffect runs once after the page appears. Here it starts listening to
  // the mouse, and the function it returns stops listening.
  useEffect(() => {
    function follow(event: PointerEvent) {
      const screen = picture.current?.getScreenCTM()
      if (!screen) return
      // Turn a position on the screen into a position in the picture.
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(screen.inverse())
      setMouse({ x: point.x, y: point.y })
    }
    window.addEventListener('pointermove', follow)
    window.addEventListener('pointerdown', follow)
    return () => {
      window.removeEventListener('pointermove', follow)
      window.removeEventListener('pointerdown', follow)
    }
  }, [])

  return (
    <svg ref={picture} className="background" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <linearGradient id="fade" gradientUnits="userSpaceOnUse" x1="0" x2="1440">
        <stop offset="0.3" stopColor="#5b78f0" />
        <stop offset="0.8" stopColor="#ff8fab" />
      </linearGradient>
      <g fill="url(#fade)">
        {dots.map((dot, i) => (
          <circle key={i} className="dot" cx={dot.x} cy={dot.y} r={dot.size} style={{ transform: push(dot, mouse) }} />
        ))}
      </g>
      <path className="fit" d={line} pathLength="1" fill="none" stroke="url(#fade)" strokeWidth="5" />
    </svg>
  )
}
