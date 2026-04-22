import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import HeroSection from './components/HeroSection'
import TransformSection from './components/TransformSection'
import AutomationSection from './components/AutomationSection'
import CTASection from './components/CTASection'

export default function App() {
  // ── Custom cursor ──────────────────────────────────────────────────────────
  const [cursor, setCursor] = useState({ x: -100, y: -100 })
  const [cursorActive, setCursorActive] = useState(false)

  useEffect(() => {
    const onMove = (e) => setCursor({ x: e.clientX, y: e.clientY })
    const onDown = () => setCursorActive(true)
    const onUp = () => setCursorActive(false)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [])

  return (
    <div className="bg-slate-900 text-gray-200 min-h-screen relative overflow-hidden">
      {/* ── Scanlines overlay ── */}
      <div className="scanlines fixed inset-0 pointer-events-none z-[90]" />

      {/* ── Custom cursor dot ── */}
      <motion.div
        className="fixed pointer-events-none z-[9999] rounded-full mix-blend-screen"
        style={{
          left: cursor.x,
          top: cursor.y,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: cursorActive ? 14 : 20,
          height: cursorActive ? 14 : 20,
          backgroundColor: cursorActive
            ? 'rgba(124, 58, 237, 0.85)'
            : 'rgba(0, 212, 255, 0.65)',
          boxShadow: cursorActive
            ? '0 0 16px #7c3aed, 0 0 32px rgba(124,58,237,0.4)'
            : '0 0 20px #00d4ff, 0 0 40px rgba(0,212,255,0.3)',
        }}
        transition={{ duration: 0.12, ease: 'easeOut' }}
      />

      {/* ── Cursor outer ring (follows with lag) ── */}
      <motion.div
        className="fixed pointer-events-none z-[9998] rounded-full border border-[#00d4ff]/30"
        style={{
          width: 40,
          height: 40,
          left: cursor.x,
          top: cursor.y,
          translateX: '-50%',
          translateY: '-50%',
        }}
        transition={{ type: 'spring', stiffness: 140, damping: 20 }}
      />

      {/* ── Sections ── */}
      <HeroSection />
      <TransformSection />
      <AutomationSection />
      <CTASection />

      {/* ── Footer ── */}
      <footer className="py-6 text-center border-t border-white/[0.04] text-gray-700 text-[11px] font-mono tracking-wider">
        © 2025 AutoFlow AI · Chaos to Order · All rights reserved
      </footer>
    </div>
  )
}
