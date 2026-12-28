import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle2, Send, MessageCircle } from 'lucide-react'

export default function ApplicationModal({ isOpen, onClose, t, initialPlan = '', initialNotes = '' }) {
  const m = t.modal
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [goal, setGoal] = useState(t.calculator.goals[0].label)
  const [plan, setPlan] = useState(initialPlan || t.pricing.plans[1].name)
  const [notes, setNotes] = useState(initialNotes)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false)
      if (initialPlan) setPlan(initialPlan)
      if (initialNotes) setNotes(initialNotes)
    }
  }, [isOpen, initialPlan, initialNotes])

  const buildWhatsAppUrl = () => {
    const text = `🔥 *HUSTLE FITNESS — Coaching Application*\n\n• Name: ${name}\n• Phone: ${phone}\n• Package: ${plan}\n• Goal: ${goal}\n• Details: ${notes || 'N/A'}`
    return `https://wa.me/201157753782?text=${encodeURIComponent(text)}`
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return
    window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', damping: 24, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg glass-panel rounded-2xl border border-[#E50914]/40 p-6 sm:p-8 shadow-[0_0_60px_rgba(229,9,20,0.28)] max-h-[92vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-4 end-4 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <>
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#E50914]/20 text-[#ff3b47] text-[11px] font-bold uppercase tracking-widest mb-2">
                    HUSTLE FITNESS
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl uppercase text-white">
                    {m.title}
                  </h3>
                  <p className="text-sm text-zinc-400 mt-1">{m.subtitle}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                      {m.name} *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={m.namePh}
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 focus:border-[#E50914] focus:outline-none text-white text-sm placeholder:text-zinc-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                      {m.phone} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={m.phonePh}
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 focus:border-[#E50914] focus:outline-none text-white text-sm placeholder:text-zinc-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                        {m.plan}
                      </label>
                      <select
                        value={plan}
                        onChange={(e) => setPlan(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#0c0c10] border border-white/15 focus:border-[#E50914] focus:outline-none text-white text-sm"
                      >
                        {t.pricing.plans.map((p) => (
                          <option key={p.id} value={`${p.name} (${p.duration})`}>
                            {p.name} ({p.duration})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                        {m.goal}
                      </label>
                      <select
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#0c0c10] border border-white/15 focus:border-[#E50914] focus:outline-none text-white text-sm"
                      >
                        {t.calculator.goals.map((g) => (
                          <option key={g.id} value={g.label}>
                            {g.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                      {m.notes}
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={m.notesPh}
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 focus:border-[#E50914] focus:outline-none text-white text-sm placeholder:text-zinc-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#E50914] hover:bg-[#ff1e2d] text-white font-extrabold text-sm uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_28px_rgba(229,9,20,0.5)] transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    {m.submit}
                  </button>
                </form>
              </>
            ) : (
              <div className="py-6 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-display text-3xl uppercase text-white">{m.successTitle}</h3>
                <p className="text-zinc-400 text-sm mt-2 max-w-sm mx-auto">{m.successDesc}</p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {m.openWa}
                  </a>
                  <button
                    onClick={onClose}
                    className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {m.close}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
