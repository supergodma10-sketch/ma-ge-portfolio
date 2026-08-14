import { useCallback, useEffect, useRef } from 'react'
import './BorderGlow.css'

function parseHSL(hsl) {
  const match = hsl.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/)
  if (!match) return { h: 78, s: 92, l: 69 }
  return { h: Number(match[1]), s: Number(match[2]), l: Number(match[3]) }
}

function glowVariables(glowColor, intensity) {
  const { h, s, l } = parseHSL(glowColor)
  const opacities = [100, 60, 50, 40, 30, 20, 10]
  const suffixes = ['', '-60', '-50', '-40', '-30', '-20', '-10']

  return opacities.reduce((variables, opacity, index) => {
    variables[`--glow-color${suffixes[index]}`] = `hsl(${h}deg ${s}% ${l}% / ${Math.min(opacity * intensity, 100)}%)`
    return variables
  }, {})
}

const gradientPositions = ['80% 55%', '69% 34%', '8% 6%', '41% 38%', '86% 85%', '82% 18%', '51% 4%']
const gradientKeys = ['--gradient-one', '--gradient-two', '--gradient-three', '--gradient-four', '--gradient-five', '--gradient-six', '--gradient-seven']
const colorMap = [0, 1, 2, 0, 1, 2, 1]

function gradientVariables(colors) {
  const variables = {}
  gradientPositions.forEach((position, index) => {
    const color = colors[Math.min(colorMap[index], colors.length - 1)]
    variables[gradientKeys[index]] = `radial-gradient(at ${position}, ${color} 0px, transparent 50%)`
  })
  variables['--gradient-base'] = `linear-gradient(${colors[0]} 0 100%)`
  return variables
}

const BorderGlow = ({
  children,
  className = '',
  edgeSensitivity = 26,
  glowColor = '78 92 69',
  backgroundColor = '#11140e',
  borderRadius = 0,
  glowRadius = 24,
  glowIntensity = 0.72,
  coneSpread = 22,
  colors = ['#d9fa63', '#7cae1d', '#314d11'],
  fillOpacity = 0.24,
}) => {
  const cardRef = useRef(null)
  const animationFrameRef = useRef(0)
  const pointerRef = useRef(null)

  const handlePointerMove = useCallback((event) => {
    pointerRef.current = { x: event.clientX, y: event.clientY }
    if (animationFrameRef.current) return

    animationFrameRef.current = requestAnimationFrame(() => {
      animationFrameRef.current = 0
      const card = cardRef.current
      const pointer = pointerRef.current
      if (!card || !pointer) return

      const rect = card.getBoundingClientRect()
      const x = pointer.x - rect.left
      const y = pointer.y - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const distanceX = Math.abs(x - centerX) / Math.max(centerX, 1)
      const distanceY = Math.abs(y - centerY) / Math.max(centerY, 1)
      const edge = Math.min(Math.max(Math.max(distanceX, distanceY), 0), 1)
      const angle = Math.atan2(y - centerY, x - centerX) * (180 / Math.PI) + 90

      card.style.setProperty('--edge-proximity', `${(edge * 100).toFixed(3)}`)
      card.style.setProperty('--cursor-angle', `${angle < 0 ? angle + 360 : angle}deg`)
    })
  }, [])

  useEffect(() => () => {
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current)
  }, [])

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`border-glow-card ${className}`.trim()}
      style={{
        '--card-bg': backgroundColor,
        '--edge-sensitivity': edgeSensitivity,
        '--border-radius': `${borderRadius}px`,
        '--glow-padding': `${glowRadius}px`,
        '--cone-spread': coneSpread,
        '--fill-opacity': fillOpacity,
        ...glowVariables(glowColor, glowIntensity),
        ...gradientVariables(colors),
      }}
    >
      <span className="edge-light" aria-hidden="true" />
      <div className="border-glow-inner">{children}</div>
    </div>
  )
}

export default BorderGlow
