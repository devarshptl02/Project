import { motion } from "framer-motion";

const TRUST = [
  "✓ Free consultation",
  "✓ No long-term contract",
  "✓ Results in 30 days",
];

const PROOF = [
  { icon: "🏢", value: "50+", sub: "businesses automated" },
  { icon: "⏱", value: "10,000+", sub: "hours saved monthly" },
  { icon: "💰", value: "$2M+", sub: "revenue unlocked" },
];

export default function CTASection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-24 px-6 bg-[#050a14] overflow-hidden text-center">
      {/* Ambient glowing orbs */}
      {[
        { color: "0,212,255", top: "15%", left: "8%" },
        { color: "124,58,237", top: "55%", right: "6%" },
        { color: "255,0,102", bottom: "18%", left: "30%" },
      ].map((orb, i) => (
        <div
          key={i}
          className="absolute w-72 h-72 rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, rgba(${orb.color},0.1) 0%, transparent 70%)`,
            filter: "blur(40px)",
            top: orb.top,
            left: orb.left,
            right: orb.right,
            bottom: orb.bottom,
          }}
        />
      ))}

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Urgency badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#ff0066]/25 bg-[#ff0066]/08 text-[#ff6688] text-[11px] font-mono tracking-[3px] uppercase mb-8">
            🚨 Stop the waste. Start today.
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="font-display font-extrabold text-[clamp(28px,5vw,58px)] leading-[1.15] mb-6"
        >
          Stop wasting time on{" "}
          <span className="text-gradient-hot">manual data entry.</span>
          <br />
          Let's build your{" "}
          <span className="text-gradient-cyan">automated system</span> today.
        </motion.h2>

        {/* Body copy */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="text-gray-500 font-mono text-[14px] leading-relaxed max-w-lg mx-auto mb-12"
        >
          Every day you delay is another day of lost revenue, employee burnout,
          and competitor advantage. The automation window is open — right now.
        </motion.p>

        {/* CTA button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.34 }}
          className="mb-8"
        >
          <motion.a
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            className="cta-btn px-14 py-5 rounded-full font-display font-bold text-[17px] text-white tracking-wide cursor-pointer relative overflow-hidden"
            href="https://calyvirt.acker7.workers.dev/"
            target="_blank"
            rel="noopener noreferrer"
            role="button"
          >
            ⚡ Automate My Business
          </motion.a>
        </motion.div>

        {/* Trust pills */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.48 }}
          className="flex gap-6 justify-center flex-wrap mb-16"
        >
          {TRUST.map((item) => (
            <span key={item} className="font-mono text-[12px] text-gray-600">
              {item}
            </span>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="w-full max-w-sm mx-auto h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-14" />

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.12, staggerChildren: 0.1 }}
          className="flex gap-10 justify-center flex-wrap"
        >
          {PROOF.map((p, i) => (
            <motion.div
              key={p.value}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.12 }}
              className="text-center"
            >
              <div className="text-[28px] mb-1">{p.icon}</div>
              <div className="font-display font-bold text-white text-[17px]">
                {p.value}
              </div>
              <div className="font-mono text-gray-600 text-[11px] mt-0.5">
                {p.sub}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
