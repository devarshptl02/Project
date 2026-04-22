import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ParticleCanvas from './ParticleCanvas'

const STATS = [
  { value: '10×', label: 'Faster Processing' },
  { value: '85%', label: 'Error Reduction' },
  { value: '24/7', label: 'Always Running' },
]

export default function TransformSection() {
  const [transformed, setTransformed] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setTransformed(true)
        })
      },
      { threshold: 0.45 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-[#050a14]"
    >
      {/* Particle canvas — this one morphs from chaos to order */}
      <ParticleCanvas transformed={transformed} interactive={false} />

      {/* Deep vignette so text reads cleanly over particles */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(5,10,20,0.85)_100%)] pointer-events-none" />

      {/* Text content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <AnimatePresence>
          {transformed && (
            <>
              {/* Order badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <span className="inline-block px-4 py-1.5 rounded-full border border-[#00d4ff]/30 bg-[#00d4ff]/10 text-[#00d4ff] text-[11px] font-mono tracking-[4px] uppercase mb-8">
                  ✦ Order Established
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.22 }}
                className="font-display text-[clamp(28px,5.5vw,66px)] font-extrabold leading-[1.15] mb-6"
              >
                <span className="block text-white">We automate the chaos.</span>
                <span className="block text-gradient-cyan">Scale faster with AI.</span>
              </motion.h2>

              {/* Sub-copy */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.38 }}
                className="text-gray-400 font-mono text-[clamp(13px,1.7vw,15px)] leading-relaxed max-w-lg mx-auto mb-12"
              >
                From scattered workflows to intelligent automation.
                <br />
                One system. Zero friction. Infinite scale.
              </motion.p>

              {/* Stats row */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.52 }}
                className="flex gap-10 justify-center flex-wrap"
              >
                {STATS.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.58 + i * 0.1 }}
                    className="text-center"
                  >
                    <div className="font-display font-extrabold text-[38px] text-gradient-cyan leading-none">
                      {s.value}
                    </div>
                    <div className="text-gray-500 font-mono text-[12px] tracking-wide mt-1">
                      {s.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Pre-transform hint — shown before scroll triggers */}
        <AnimatePresence>
          {!transformed && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-gray-700 font-mono text-[13px] tracking-widest uppercase"
            >
              ↓ Watch the transformation
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
