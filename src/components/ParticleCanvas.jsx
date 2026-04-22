import { useEffect, useRef, useCallback } from 'react'

const PARTICLE_COUNT = 130
const MAGNET_RADIUS = 160
const MAGNET_STRENGTH = 0.055
const CONNECTION_DIST = 68
const MAX_SPEED = 2.8
const MIN_SPEED = 0.25

/**
 * ParticleCanvas
 * Props:
 *   transformed  {boolean} — when true, particles snap to grid (order mode)
 *   interactive  {boolean} — when true, mouse magnet is active (default true)
 */
export default function ParticleCanvas({ transformed = false, interactive = true }) {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const mouseRef = useRef({ x: -9999, y: -9999 })
  const animRef = useRef(null)
  const transformedRef = useRef(transformed)

  // Keep ref in sync so the RAF closure reads current value without re-creating
  useEffect(() => {
    transformedRef.current = transformed
  }, [transformed])

  // ── Init particles ──────────────────────────────────────────────────────────
  const initParticles = useCallback((w, h) => {
    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 1.6,
      vy: (Math.random() - 0.5) * 1.6,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.45 + 0.25,
      hue: Math.random() > 0.5 ? 193 : 270, // cyan vs purple
      targetX: 0,
      targetY: 0,
    }))
  }, [])

  // ── Compute hex-ish grid targets ────────────────────────────────────────────
  const computeTargets = useCallback((w, h) => {
    const cols = 13
    const rows = Math.ceil(PARTICLE_COUNT / cols)
    const gapX = Math.min((w * 0.62) / (cols - 1), 58)
    const gapY = Math.min((h * 0.55) / (rows - 1), 48)
    const startX = (w - gapX * (cols - 1)) / 2
    const startY = (h - gapY * (rows - 1)) / 2

    particlesRef.current.forEach((p, i) => {
      const col = i % cols
      const row = Math.floor(i / cols)
      // Slight hex offset every other row
      const offset = row % 2 === 0 ? 0 : gapX * 0.5
      p.targetX = startX + col * gapX + offset
      p.targetY = startY + row * gapY
    })
  }, [])

  // ── Main animation loop ─────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      initParticles(canvas.width, canvas.height)
      computeTargets(canvas.width, canvas.height)
    }

    resize()
    window.addEventListener('resize', resize)

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    if (interactive) {
      window.addEventListener('mousemove', onMouseMove)
    }

    // ── Draw loop ─────────────────────────────────────────────────────────────
    const draw = () => {
      const ctx = canvas.getContext('2d')
      const W = canvas.width
      const H = canvas.height
      const isOrdered = transformedRef.current
      const mx = mouseRef.current.x
      const my = mouseRef.current.y
      const pts = particlesRef.current

      ctx.clearRect(0, 0, W, H)

      // ── CHAOS MODE ──────────────────────────────────────────────────────────
      if (!isOrdered) {
        pts.forEach((p) => {
          // Mouse magnet force
          if (interactive) {
            const dx = mx - p.x
            const dy = my - p.y
            const dist = Math.sqrt(dx * dx + dy * dy)
            if (dist < MAGNET_RADIUS && dist > 1) {
              const force = ((MAGNET_RADIUS - dist) / MAGNET_RADIUS) * MAGNET_STRENGTH
              p.vx += (dx / dist) * force
              p.vy += (dy / dist) * force
            }
          }

          // Damping
          p.vx *= 0.985
          p.vy *= 0.985

          // Speed floor — keeps particles drifting when far from cursor
          const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
          if (spd > MAX_SPEED) {
            p.vx = (p.vx / spd) * MAX_SPEED
            p.vy = (p.vy / spd) * MAX_SPEED
          }
          if (spd < MIN_SPEED) {
            p.vx += (Math.random() - 0.5) * 0.08
            p.vy += (Math.random() - 0.5) * 0.08
          }

          p.x += p.vx
          p.y += p.vy

          // Bounce off edges
          if (p.x < 0 || p.x > W) { p.vx *= -1; p.x = Math.max(0, Math.min(W, p.x)) }
          if (p.y < 0 || p.y > H) { p.vy *= -1; p.y = Math.max(0, Math.min(H, p.y)) }

          // Draw glow dot
          ctx.shadowBlur = 8
          ctx.shadowColor = `hsla(${p.hue}, 100%, 65%, 0.5)`
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${p.opacity})`
          ctx.fill()
        })

        ctx.shadowBlur = 0

      // ── ORDER MODE ───────────────────────────────────────────────────────────
      } else {
        // Lerp toward grid positions
        pts.forEach((p) => {
          p.x += (p.targetX - p.x) * 0.09
          p.y += (p.targetY - p.y) * 0.09
        })

        // Draw connecting lines with gradient stroke
        ctx.save()
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const dx = pts[i].x - pts[j].x
            const dy = pts[i].y - pts[j].y
            const d = Math.sqrt(dx * dx + dy * dy)
            if (d < CONNECTION_DIST) {
              const alpha = (1 - d / CONNECTION_DIST) * 0.55
              const grad = ctx.createLinearGradient(pts[i].x, pts[i].y, pts[j].x, pts[j].y)
              grad.addColorStop(0, `hsla(193, 100%, 65%, ${alpha})`)
              grad.addColorStop(1, `hsla(270, 100%, 70%, ${alpha})`)
              ctx.beginPath()
              ctx.moveTo(pts[i].x, pts[i].y)
              ctx.lineTo(pts[j].x, pts[j].y)
              ctx.strokeStyle = grad
              ctx.lineWidth = 0.75
              ctx.shadowBlur = 6
              ctx.shadowColor = 'rgba(0,212,255,0.25)'
              ctx.stroke()
            }
          }
        }
        ctx.restore()

        // Draw nodes (brighter in order mode)
        pts.forEach((p) => {
          ctx.shadowBlur = 14
          ctx.shadowColor = `hsla(${p.hue}, 100%, 65%, 0.7)`
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size + 1.2, 0, Math.PI * 2)
          ctx.fillStyle = `hsla(${p.hue}, 100%, 78%, 0.92)`
          ctx.fill()
        })

        ctx.shadowBlur = 0
      }

      animRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
      if (interactive) window.removeEventListener('mousemove', onMouseMove)
    }
  }, [initParticles, computeTargets, interactive])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
    />
  )
}
