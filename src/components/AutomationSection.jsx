import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ─── Task definitions ──────────────────────────────────────────────────────────
const TASKS = [
  { id: 1, icon: '🧾', label: 'Invoice Processing', hours: 3, money: 240 },
  { id: 2, icon: '📧', label: 'Email Sorting',       hours: 2, money: 160 },
  { id: 3, icon: '⌨️', label: 'Data Entry',          hours: 4, money: 320 },
  { id: 4, icon: '📊', label: 'Report Generation',   hours: 5, money: 400 },
  { id: 5, icon: '📑', label: 'Spreadsheet Updates', hours: 3, money: 240 },
  { id: 6, icon: '📝', label: 'Meeting Notes',        hours: 2, money: 160 },
]

// ─── Task card ────────────────────────────────────────────────────────────────
function TaskCard({ task, done, processing }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: done ? 0.4 : 1, x: 0 }}
      transition={{ duration: 0.4 }}
      draggable={!done && !processing}
      onDragStart={(e) => {
        e.dataTransfer.setData('taskId', task.id)
        e.dataTransfer.effectAllowed = 'move'
      }}
      className={`
        flex items-center gap-3 px-4 py-3 rounded-xl border transition-all select-none
        ${done
          ? 'border-emerald-500/25 bg-emerald-500/05'
          : processing
            ? 'border-[#00d4ff]/50 bg-[#00d4ff]/10 cursor-wait'
            : 'border-white/08 bg-white/[0.03] hover:border-purple-500/40 hover:bg-white/[0.05] task-draggable hover:-translate-y-0.5'
        }
      `}
    >
      <span className="text-[22px] leading-none">{task.icon}</span>
      <div className="flex-1 min-w-0">
        <p className={`font-mono text-[13px] truncate ${done ? 'text-emerald-400' : 'text-gray-200'}`}>
          {done ? '✓ ' : ''}{task.label}
        </p>
        <p className="font-mono text-[11px] text-gray-600 mt-0.5">
          {task.hours}h/wk · ${task.money}/mo
        </p>
      </div>
      {!done && !processing && (
        <span className="text-gray-700 font-mono text-[11px]">drag →</span>
      )}
      {processing && (
        <span
          className="text-[#00d4ff] text-[15px]"
          style={{ animation: 'spinSlow 0.5s linear infinite' }}
        >
          ⚙
        </span>
      )}
    </motion.div>
  )
}

// ─── AI Engine Drop Zone ──────────────────────────────────────────────────────
function AIEngine({ onDrop, processing, allDone }) {
  const [isDragOver, setDragOver] = useState(false)

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => { e.preventDefault(); setDragOver(false); onDrop(e) }}
      className={`
        relative flex flex-col items-center justify-center
        h-56 rounded-2xl border-2 border-dashed transition-all overflow-hidden
        ${isDragOver
          ? 'drop-zone-hover border-[#00d4ff] bg-[#00d4ff]/05'
          : 'border-purple-600/35 bg-purple-900/05'
        }
      `}
    >
      {/* Orbit rings */}
      {[80, 130, 180].map((size, i) => (
        <div
          key={i}
          className="absolute rounded-full border border-current pointer-events-none"
          style={{
            width: size,
            height: size,
            borderColor: isDragOver ? 'rgba(0,212,255,0.2)' : 'rgba(124,58,237,0.15)',
            animation: `${i % 2 === 0 ? 'spinSlow' : 'spinReverse'} ${6 + i * 3}s linear infinite`,
          }}
        />
      ))}

      {/* Robot icon */}
      <div
        className="text-[42px] mb-3 relative z-10"
        style={{
          filter: 'drop-shadow(0 0 10px rgba(0,212,255,0.5))',
          animation: processing ? 'spinSlow 0.6s linear infinite' : 'floatUpDown 3s ease-in-out infinite',
        }}
      >
        🤖
      </div>

      <p
        className="font-mono text-[13px] relative z-10 px-4 text-center transition-colors"
        style={{ color: isDragOver ? '#00d4ff' : '#7c3aed' }}
      >
        {processing
          ? '⚡ Processing...'
          : allDone
            ? '✅ All tasks automated!'
            : isDragOver
              ? 'Drop to automate!'
              : 'Drop tasks here'
        }
      </p>
    </div>
  )
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ icon, value, label, color }) {
  return (
    <div
      className="flex-1 flex flex-col items-center gap-1 py-5 px-4 rounded-2xl border transition-all"
      style={{
        background: `rgba(${color === 'cyan' ? '0,212,255' : '16,185,129'},0.05)`,
        borderColor: `rgba(${color === 'cyan' ? '0,212,255' : '16,185,129'},0.15)`,
      }}
    >
      <span className="text-[22px]">{icon}</span>
      <motion.span
        key={value}
        initial={{ y: 8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="font-display font-extrabold text-[26px] leading-none"
        style={{ color: color === 'cyan' ? '#00d4ff' : '#10b981' }}
      >
        {value}
      </motion.span>
      <span className="font-mono text-[11px] text-gray-500 mt-0.5">{label}</span>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function AutomationSection() {
  const [completed, setCompleted] = useState(new Set())
  const [processingId, setProcessingId] = useState(null)
  const [hoursSaved, setHoursSaved] = useState(0)
  const [moneySaved, setMoneySaved] = useState(0)

  const handleDrop = (e) => {
    const taskId = parseInt(e.dataTransfer.getData('taskId'), 10)
    const task = TASKS.find((t) => t.id === taskId)
    if (!task || completed.has(taskId) || processingId !== null) return

    setProcessingId(taskId)

    setTimeout(() => {
      setCompleted((prev) => new Set([...prev, taskId]))
      setHoursSaved((h) => h + task.hours)
      setMoneySaved((m) => m + task.money)
      setProcessingId(null)
    }, 780)
  }

  const allDone = completed.size === TASKS.length

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-24 px-6 bg-[#060c1a] grid-bg overflow-hidden">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-14 max-w-2xl"
      >
        <span className="inline-block px-4 py-1.5 rounded-full border border-[#00d4ff]/25 bg-[#00d4ff]/08 text-[#00d4ff] text-[11px] font-mono tracking-[3px] uppercase mb-5">
          Interactive Demo
        </span>
        <h2 className="font-display font-extrabold text-[clamp(26px,4.5vw,48px)] text-white mb-3">
          Drag your tasks.{' '}
          <span className="text-gradient-cyan">Watch AI work.</span>
        </h2>
        <p className="font-mono text-gray-500 text-[13px]">
          Drop any manual task into the AI engine to instantly automate it
        </p>
      </motion.div>

      {/* Two-column layout */}
      <div className="w-full max-w-3xl flex gap-8 items-start flex-wrap justify-center">

        {/* ── Left: Manual Tasks ── */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex-1 min-w-[270px] max-w-sm"
        >
          <p className="font-mono text-[11px] text-gray-600 tracking-[3px] uppercase mb-4">
            ⚠ Manual Tasks ({TASKS.length - completed.size} remaining)
          </p>
          <div className="flex flex-col gap-3">
            {TASKS.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                done={completed.has(task.id)}
                processing={processingId === task.id}
              />
            ))}
          </div>
        </motion.div>

        {/* ── Right: AI Engine + Stats ── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 min-w-[270px] max-w-sm flex flex-col gap-4"
        >
          <p className="font-mono text-[11px] text-gray-600 tracking-[3px] uppercase">
            ✦ AI Automation Engine
          </p>

          <AIEngine
            onDrop={handleDrop}
            processing={processingId !== null}
            allDone={allDone}
          />

          {/* Stats */}
          <div className="flex gap-3">
            <StatCard icon="⏱" value={`${hoursSaved}h`}  label="Hours Saved"  color="cyan"  />
            <StatCard icon="💰" value={`$${moneySaved.toLocaleString()}`} label="Money Saved" color="green" />
          </div>

          {/* Annual projection */}
          <AnimatePresence>
            {moneySaved > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 8, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -4, height: 0 }}
                className="rounded-xl border border-emerald-500/20 bg-emerald-500/05 px-4 py-3 font-mono text-[12px] text-emerald-400 text-center"
              >
                📈 ~${(moneySaved * 12).toLocaleString()} potential annual savings
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
