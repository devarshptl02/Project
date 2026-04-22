import { motion } from 'framer-motion'
import ParticleCanvas from './ParticleCanvas'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

const CHAOS_TAGS = ['Invoice chaos', 'Email overload', 'Data entry hell', 'Report fatigue']

export default function HeroSection() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[#050a14]">
      {/* Particle field */}
      <ParticleCanvas transformed={false} interactive={true} />

      {/* Radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,10,20,0.75)_100%)] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Warning badge */}
        <motion.div {...fadeUp(0.1)}>
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#ff0066]/30 bg-[#ff0066]/10 text-[#ff6688] text-[11px] font-mono tracking-[4px] uppercase mb-8">
            ⚠ Warning: Chaos Detected
          </span>
        </motion.div>

        {/* Glitch headline */}
        <motion.h1
          {...fadeUp(0.2)}
          className="font-display text-[clamp(34px,6.5vw,76px)] font-extrabold leading-[1.1] mb-6"
        >
          <span
            className="glitch block text-white"
            data-text="Is your business"
          >
            Is your business
          </span>
          <span
            className="glitch block text-[#ff0066]"
            data-text="workflow a mess?"
          >
            workflow a mess?
          </span>
        </motion.h1>

        {/* Sub-copy */}
        <motion.p {...fadeUp(0.35)} className="text-gray-500 font-mono text-[clamp(13px,1.8vw,16px)] leading-relaxed max-w-md mx-auto mb-10">
          Manual processes are draining your team.
          <br />
          Every hour wasted is revenue you'll never recover.
        </motion.p>

        {/* Chaos tags */}
        <motion.div
          {...fadeUp(0.5)}
          className="flex flex-wrap gap-3 justify-center"
        >
          {CHAOS_TAGS.map((tag) => (
            <span
              key={tag}
              className="px-4 py-2 rounded-md border border-[#ff0066]/20 bg-[#ff0066]/08 text-[#ff6688] text-[12px] font-mono"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[11px] font-mono tracking-[3px] text-gray-600 uppercase">
          Scroll Down
        </span>
        <div
          className="w-px h-10 bg-gradient-to-b from-gray-600 to-transparent"
          style={{ animation: 'scrollPulse 2s ease-in-out infinite' }}
        />
      </motion.div>
    </section>
  )
}
