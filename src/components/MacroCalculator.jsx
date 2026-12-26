import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Flame, Dumbbell, Wheat, Droplets, ArrowRight } from 'lucide-react'

export default function MacroCalculator({ t, onApplyWithMacros }) {
  const c = t.calculator
  const [gender, setGender] = useState('male')
  const [age, setAge] = useState(24)
  const [weight, setWeight] = useState(78)
  const [height, setHeight] = useState(178)
  const [activity, setActivity] = useState(1.55)
  const [goalId, setGoalId] = useState('cut')

  const results = useMemo(() => {
    const w = Math.max(35, Math.min(220, Number(weight) || 75))
    const h = Math.max(120, Math.min(230, Number(height) || 175))
    const a = Math.max(14, Math.min(80, Number(age) || 24))

    // Mifflin-St Jeor BMR
    const bmr =
      gender === 'male'
        ? 10 * w + 6.25 * h - 5 * a + 5
        : 10 * w + 6.25 * h - 5 * a - 161

    const tdee = bmr * activity
    const selectedGoal = c.goals.find((g) => g.id === goalId) || c.goals[0]
    const targetCalories = Math.max(1350, Math.round(tdee + selectedGoal.offset))

    // High-performance macro split
    const proteinGrams = Math.round(w * (goalId === 'cut' ? 2.2 : 2.0))
    const fatGrams = Math.round((targetCalories * 0.25) / 9)
    const remainingCals = Math.max(200, targetCalories - proteinGrams * 4 - fatGrams * 9)
    const carbGrams = Math.round(remainingCals / 4)

    const totalMacroCals = proteinGrams * 4 + carbGrams * 4 + fatGrams * 9
    return {
      calories: targetCalories,
      protein: proteinGrams,
      carbs: carbGrams,
      fats: fatGrams,
      proteinPct: Math.round(((proteinGrams * 4) / totalMacroCals) * 100),
      carbsPct: Math.round(((carbGrams * 4) / totalMacroCals) * 100),
      fatsPct: Math.round(((fatGrams * 9) / totalMacroCals) * 100),
    }
  }, [gender, age, weight, height, activity, goalId, c.goals])

  return (
    <section id="calculator" className="relative py-24 sm:py-28 overflow-hidden">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[340px] bg-[#E50914]/12 blur-[140px] rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E50914]/15 border border-[#E50914]/40 text-[#ff3b47] text-xs font-bold uppercase tracking-widest mb-4">
            <Flame className="w-3.5 h-3.5" />
            {c.eyebrow}
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-wide text-white leading-none">
            {c.title}{' '}
            <span className="text-[#E50914] text-glow">{c.titleAccent}</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">{c.subtitle}</p>
        </motion.div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            {/* Gender */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2.5">
                {c.gender}
              </label>
              <div className="grid grid-cols-2 gap-3">
                {['male', 'female'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`py-3 rounded-xl text-sm font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                      gender === g
                        ? 'bg-[#E50914] border-[#ff1e2d] text-white shadow-[0_0_20px_rgba(229,9,20,0.4)]'
                        : 'bg-white/5 border-white/10 text-zinc-300 hover:border-white/25'
                    }`}
                  >
                    {g === 'male' ? c.male : c.female}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders / Numeric Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {/* Age */}
              <div className="bg-black/40 border border-white/10 rounded-xl p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold uppercase text-zinc-400">{c.age}</span>
                  <span className="text-lg font-display text-white">{age}</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="65"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full accent-[#E50914] cursor-pointer"
                />
              </div>

              {/* Weight */}
              <div className="bg-black/40 border border-white/10 rounded-xl p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold uppercase text-zinc-400">{c.weight}</span>
                  <span className="text-lg font-display text-white">{weight} kg</span>
                </div>
                <input
                  type="range"
                  min="42"
                  max="150"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full accent-[#E50914] cursor-pointer"
                />
              </div>

              {/* Height */}
              <div className="bg-black/40 border border-white/10 rounded-xl p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold uppercase text-zinc-400">{c.height}</span>
                  <span className="text-lg font-display text-white">{height} cm</span>
                </div>
                <input
                  type="range"
                  min="145"
                  max="210"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-[#E50914] cursor-pointer"
                />
              </div>
            </div>

            {/* Activity Level */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2.5">
                {c.activity}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {c.activities.map((act) => (
                  <button
                    key={act.value}
                    type="button"
                    onClick={() => setActivity(act.value)}
                    className={`py-2.5 px-3.5 rounded-xl text-xs sm:text-sm font-semibold text-start border transition-all cursor-pointer ${
                      activity === act.value
                        ? 'bg-[#E50914]/20 border-[#E50914] text-white'
                        : 'bg-white/5 border-white/10 text-zinc-400 hover:text-zinc-200 hover:border-white/20'
                    }`}
                  >
                    {act.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Goal */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2.5">
                {c.goal}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {c.goals.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGoalId(g.id)}
                    className={`py-3 px-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wide border transition-all cursor-pointer ${
                      goalId === g.id
                        ? 'bg-[#E50914] border-[#ff1e2d] text-white shadow-[0_0_20px_rgba(229,9,20,0.35)]'
                        : 'bg-white/5 border-white/10 text-zinc-300 hover:border-white/25'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Live Results Panel */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 glass-panel-crimson rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="pointer-events-none absolute -bottom-20 -right-20 w-56 h-56 rounded-full bg-[#E50914]/25 blur-[70px]" />

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#ff4d57]">
                {c.resultTitle}
              </span>

              {/* Big Calorie Readout */}
              <div className="mt-4 pb-6 border-b border-white/10 flex items-baseline gap-3">
                <span className="font-display text-6xl sm:text-7xl text-white text-glow leading-none">
                  {results.calories.toLocaleString()}
                </span>
                <span className="text-sm font-bold uppercase tracking-widest text-zinc-300">
                  KCAL / DAY
                </span>
              </div>

              {/* Macro Breakdown Bars */}
              <div className="mt-6 space-y-5">
                {/* Protein */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="flex items-center gap-2 font-bold text-white">
                      <Dumbbell className="w-4 h-4 text-[#ff2a36]" />
                      {c.protein}
                    </span>
                    <span className="font-bold text-white">
                      {results.protein}g{' '}
                      <span className="text-xs text-zinc-400">({results.proteinPct}%)</span>
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-black/50 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#E50914] to-[#ff4d57] transition-all duration-500"
                      style={{ width: `${results.proteinPct}%` }}
                    />
                  </div>
                </div>

                {/* Carbs */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="flex items-center gap-2 font-bold text-white">
                      <Wheat className="w-4 h-4 text-amber-400" />
                      {c.carbs}
                    </span>
                    <span className="font-bold text-white">
                      {results.carbs}g{' '}
                      <span className="text-xs text-zinc-400">({results.carbsPct}%)</span>
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-black/50 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all duration-500"
                      style={{ width: `${results.carbsPct}%` }}
                    />
                  </div>
                </div>

                {/* Fats */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="flex items-center gap-2 font-bold text-white">
                      <Droplets className="w-4 h-4 text-sky-400" />
                      {c.fats}
                    </span>
                    <span className="font-bold text-white">
                      {results.fats}g{' '}
                      <span className="text-xs text-zinc-400">({results.fatsPct}%)</span>
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-black/50 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-300 transition-all duration-500"
                      style={{ width: `${results.fatsPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onApplyWithMacros(
                  `${weight}kg, ${height}cm, ${age}yrs | Target: ${results.calories} kcal (P:${results.protein}g / C:${results.carbs}g / F:${results.fats}g)`
                )
              }
              className="mt-8 w-full py-4 px-5 rounded-xl bg-white hover:bg-zinc-100 text-[#050507] font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_28px_rgba(255,255,255,0.2)] cursor-pointer group"
            >
              <span>{c.cta}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
