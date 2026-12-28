import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  Flame,
  ArrowRight,
  Check,
  ChevronDown,
  Trophy,
  Zap,
  ShieldCheck,
  Maximize2,
  X,
  MessageCircle,
  Sparkles,
  ArrowUp,
} from 'lucide-react'
import { CONTENT } from './data/content'
import { HustleLogo, HustleEmblem } from './components/HustleLogo'
import Hero3DScene from './components/Hero3DScene'
import Coach3DOrb from './components/Coach3DOrb'
import Tilt3DCard from './components/Tilt3DCard'
import Navbar from './components/Navbar'
import MacroCalculator from './components/MacroCalculator'
import ApplicationModal from './components/ApplicationModal'

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 1200
    const startTime = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const nextVal = Math.round(eased * value)
      if (nextVal !== start) {
        start = nextVal
        setDisplay(nextVal)
      }
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [isInView, value])

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  )
}

export default function App() {
  const [lang, setLang] = useState('en')
  const [currency, setCurrency] = useState('egp')
  const [lightboxImg, setLightboxImg] = useState(null)
  const [openFaq, setOpenFaq] = useState(0)
  const [modalState, setModalState] = useState({ open: false, plan: '', notes: '' })
  const [showSplash, setShowSplash] = useState(true)

  const t = CONTENT[lang]

  useEffect(() => {
    document.documentElement.dir = t.dir
    document.documentElement.lang = lang
  }, [lang, t.dir])

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 750)
    return () => clearTimeout(timer)
  }, [])

  const openModal = (plan = '', notes = '') => {
    setModalState({ open: true, plan, notes })
  }

  return (
    <div className="min-h-screen bg-[#050507] text-white relative selection:bg-[#E50914] selection:text-white">
      {/* Fast Cinematic Splash Preloader */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className="fixed inset-0 z-[200] bg-[#050507] flex flex-col items-center justify-center gap-4"
          >
            <motion.div
              initial={{ scale: 0.82, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <HustleLogo className="h-16 sm:h-20 w-auto drop-shadow-[0_0_32px_rgba(229,9,20,0.6)]" />
            </motion.div>
            <div className="w-40 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-[#E50914] to-[#ff4d57]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <Navbar lang={lang} setLang={setLang} t={t} onOpenModal={() => openModal()} />

      {/* ===================================================== */}
      {/* HERO SECTION WITH REAL-TIME THREE.JS 3D SCENE         */}
      {/* ===================================================== */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-28 pb-16 lg:pt-24 lg:pb-20 overflow-hidden bg-grid-pattern"
      >
        {/* Interactive Three.js 3D Barbell, Energy Rings & Embers */}
        <Hero3DScene />

        {/* Atmospheric Crimson Radial Gradients */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-[#E50914]/18 blur-[150px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-[620px] h-[420px] rounded-full bg-[#E50914]/14 blur-[160px]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050507] to-transparent z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-7 text-center lg:text-start"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E50914]/15 border border-[#E50914]/45 text-[#ff424e] text-xs font-extrabold uppercase tracking-widest mb-6 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#ff1e2d] animate-ping" />
                {t.hero.badge}
              </div>

              <h1 className="font-display text-5xl sm:text-7xl xl:text-[5.5rem] uppercase leading-[0.96] tracking-wide text-white">
                {t.hero.titleLine1}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#ff1e2d] via-[#E50914] to-[#ff6b74] text-glow mt-1">
                  {t.hero.titleLine2}
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg lg:text-xl text-zinc-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {t.hero.subtitle}
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => openModal()}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#E50914] hover:bg-[#ff1e2d] text-white font-extrabold text-sm uppercase tracking-widest flex items-center justify-center gap-2.5 shadow-[0_0_32px_rgba(229,9,20,0.55)] hover:shadow-[0_0_46px_rgba(255,30,45,0.75)] transition-all cursor-pointer group animate-pulse-crimson"
                >
                  <Flame className="w-5 h-5" />
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                </button>

                <a
                  href="#results"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#E50914]/60 text-white font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-2 transition-all backdrop-blur-md"
                >
                  <Trophy className="w-4 h-4 text-[#E50914]" />
                  <span>{t.hero.secondaryCta}</span>
                </a>
              </div>

              {/* Quick Trust Strip */}
              <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
                <div>
                  <div className="font-display text-2xl sm:text-3xl text-white">
                    {t.hero.stat1Value}
                  </div>
                  <div className="text-[11px] sm:text-xs uppercase tracking-wider text-zinc-400 mt-0.5">
                    {t.hero.stat1Label}
                  </div>
                </div>
                <div className="border-x border-white/10 px-3">
                  <div className="font-display text-2xl sm:text-3xl text-[#ff2a36]">
                    {t.hero.stat2Value}
                  </div>
                  <div className="text-[11px] sm:text-xs uppercase tracking-wider text-zinc-400 mt-0.5">
                    {t.hero.stat2Label}
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl text-white">
                    {t.hero.stat3Value}
                  </div>
                  <div className="text-[11px] sm:text-xs uppercase tracking-wider text-zinc-400 mt-0.5">
                    {t.hero.stat3Label}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right 3D Interactive Trainer Portrait Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="lg:col-span-5 flex justify-center"
            >
              <Tilt3DCard maxTilt={11} className="w-full max-w-[440px] rounded-3xl">
                <div className="relative rounded-3xl p-[2px] bg-gradient-to-br from-[#ff1e2d] via-white/15 to-[#E50914]/30 shadow-[0_24px_80px_rgba(229,9,20,0.32)]">
                  <div className="relative rounded-[22px] overflow-hidden bg-[#0a0a0e]">
                    <img
                      src="./images/trainer-hero.jpeg"
                      alt="Hustle Fitness Head Coach"
                      className="w-full aspect-[4/4.4] object-cover object-top"
                    />
                    {/* Gradient Bottom Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent" />

                    {/* Bottom Card Info */}
                    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E50914]/90 text-[10px] font-extrabold uppercase tracking-widest text-white mb-2">
                        <Zap className="w-3 h-3" />
                        {t.hero.cardTag}
                      </div>
                      <div className="font-display text-xl sm:text-2xl tracking-wider uppercase text-white">
                        {t.hero.cardTitle}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating 3D Depth Badge Top-Right */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:flex items-center gap-2.5 absolute -top-5 -end-5 px-4 py-2.5 rounded-2xl glass-panel border border-[#E50914]/40 shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
                  style={{ transform: 'translateZ(40px)' }}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#E50914]/20 flex items-center justify-center text-[#ff2a36]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold uppercase text-white">100% Custom</div>
                    <div className="text-[10px] text-zinc-400">Training &amp; Macros</div>
                  </div>
                </motion.div>
              </Tilt3DCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* INFINITE CRIMSON MARQUEE TICKER                       */}
      {/* ===================================================== */}
      <div className="relative py-4 bg-[#E50914] border-y border-white/15 overflow-hidden select-none -skew-y-1 my-4 shadow-[0_0_40px_rgba(229,9,20,0.4)]">
        <div className="animate-marquee flex items-center gap-10">
          {[...t.marquee, ...t.marquee, ...t.marquee].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10 shrink-0">
              <span className="font-display text-xl sm:text-2xl uppercase tracking-widest text-white">
                {item}
              </span>
              <span className="w-2.5 h-2.5 rotate-45 bg-black/75" />
            </div>
          ))}
        </div>
      </div>

      {/* ===================================================== */}
      {/* ANIMATED IMPACT STATS BAR                             */}
      {/* ===================================================== */}
      <section className="py-16 sm:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {t.stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-panel rounded-2xl p-6 text-center border-t-2 border-t-[#E50914]/70 hover:border-[#E50914] transition-colors"
              >
                <div className="font-display text-4xl sm:text-5xl text-white text-glow">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-zinc-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* CLIENT TRANSFORMATIONS SHOWCASE (3D TILT + LIGHTBOX)  */}
      {/* ===================================================== */}
      <section id="results" className="py-20 sm:py-28 relative overflow-hidden">
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[420px] bg-[#E50914]/10 blur-[150px] rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="flex justify-center mb-3">
              <HustleEmblem className="w-16 h-9" />
            </div>
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#ff3b47]">
              {t.transformations.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-wide text-white leading-none">
              {t.transformations.title}{' '}
              <span className="text-[#E50914] text-glow">{t.transformations.titleAccent}</span>
            </h2>
            <p className="mt-4 text-zinc-400 text-base sm:text-lg">{t.transformations.subtitle}</p>
          </motion.div>

          {/* 3D Transformation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {t.transformations.items.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
              >
                <Tilt3DCard
                  maxTilt={8}
                  onClick={() => setLightboxImg(item)}
                  className="h-full rounded-2xl glass-panel border border-white/10 hover:border-[#E50914]/70 overflow-hidden cursor-pointer group flex flex-col"
                >
                  {/* Image Container */}
                  <div className="relative overflow-hidden bg-black aspect-[4/4.6]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 start-3 px-3 py-1 rounded-full bg-[#E50914] text-white text-[11px] font-extrabold uppercase tracking-widest shadow-lg">
                      {item.duration}
                    </div>
                    <div className="absolute top-3 end-3 p-2 rounded-full bg-black/70 backdrop-blur-md text-white opacity-80 group-hover:opacity-100 group-hover:bg-[#E50914] transition-all">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#ff3b47]">
                        {item.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-2xl uppercase text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{item.quote}</p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-zinc-200">{item.metrics}</span>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* MEET THE COACH & 4-PILLAR SYSTEM + 3D ORB             */}
      {/* ===================================================== */}
      <section id="coaching" className="py-20 sm:py-28 relative bg-[#08080c] border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Trainer AI Back Pose + 3D Orb */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 relative flex flex-col items-center"
            >
              <Tilt3DCard maxTilt={9} className="w-full max-w-[400px] rounded-3xl">
                <div className="relative rounded-3xl p-[2px] bg-gradient-to-tr from-[#E50914] via-white/10 to-[#ff2a36]">
                  <div className="relative rounded-[22px] overflow-hidden bg-black">
                    <img
                      src="./images/trainer-back.jpeg"
                      alt="Hustle Fitness Coach Physique"
                      className="w-full aspect-[3/4.1] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                    <div className="absolute bottom-5 inset-x-5">
                      <span className="inline-block px-3 py-1 rounded-md bg-[#E50914] text-[10px] font-extrabold uppercase tracking-widest mb-2">
                        {t.coaching.coachBadge}
                      </span>
                      <p className="text-sm sm:text-base font-semibold italic text-zinc-100 leading-snug">
                        {t.coaching.coachQuote}
                      </p>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>

              {/* Floating Live 3D Three.js Kinetic Orb */}
              <div className="hidden sm:block absolute -top-10 -end-6 pointer-events-none">
                <Coach3DOrb className="w-36 h-36 drop-shadow-[0_0_24px_rgba(229,9,20,0.5)]" />
              </div>
            </motion.div>

            {/* Right: 4-Pillar Coaching System */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#ff3b47]">
                {t.coaching.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl uppercase leading-none text-white">
                {t.coaching.title}{' '}
                <span className="text-[#E50914] text-glow">{t.coaching.titleAccent}</span>
              </h2>
              <p className="mt-4 text-zinc-400 text-base sm:text-lg max-w-2xl">
                {t.coaching.subtitle}
              </p>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {t.coaching.pillars.map((pillar, idx) => (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="glass-panel rounded-2xl p-6 hover:border-[#E50914]/60 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-display text-3xl text-[#E50914] group-hover:scale-110 transition-transform inline-block">
                        {pillar.id}
                      </span>
                      <Sparkles className="w-4 h-4 text-zinc-500 group-hover:text-[#ff3b47] transition-colors" />
                    </div>
                    <h3 className="font-display text-xl uppercase tracking-wide text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{pillar.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* COACHING PACKAGES / PRICING TIERS                     */}
      {/* ===================================================== */}
      <section id="plans" className="py-24 sm:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header + Currency Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#ff3b47]">
              {t.pricing.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl uppercase leading-none text-white">
              {t.pricing.title}{' '}
              <span className="text-[#E50914] text-glow">{t.pricing.titleAccent}</span>
            </h2>
            <p className="mt-4 text-zinc-400 text-base sm:text-lg">{t.pricing.subtitle}</p>

            {/* Currency Toggle */}
            <div className="mt-7 inline-flex p-1 rounded-xl bg-white/5 border border-white/10">
              {['egp', 'usd'].map((curr) => (
                <button
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className={`px-5 py-2 rounded-lg text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer ${
                    currency === curr
                      ? 'bg-[#E50914] text-white shadow-[0_0_16px_rgba(229,9,20,0.45)]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {t.pricing.currencyToggle[curr]}
                </button>
              ))}
            </div>
          </motion.div>

          {/* 3 Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {t.pricing.plans.map((plan, idx) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex"
              >
                <Tilt3DCard
                  maxTilt={7}
                  className={`w-full rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative ${
                    plan.popular
                      ? 'glass-panel-crimson border-2 border-[#E50914] shadow-[0_0_55px_rgba(229,9,20,0.28)] lg:-translate-y-3'
                      : 'glass-panel border border-white/10 hover:border-white/25'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 px-4 py-1 rounded-full bg-[#E50914] text-white text-[11px] font-extrabold uppercase tracking-widest shadow-[0_0_20px_rgba(229,9,20,0.6)] whitespace-nowrap">
                      {t.pricing.popularTag}
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl sm:text-3xl uppercase text-white">
                        {plan.name}
                      </h3>
                      <span className="px-3 py-1 rounded-lg bg-white/10 text-xs font-bold text-zinc-200">
                        {plan.duration}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{plan.desc}</p>

                    {/* Price */}
                    <div className="mt-6 pb-6 border-b border-white/10 flex items-baseline gap-2">
                      <span className="font-display text-5xl sm:text-6xl text-white">
                        {currency === 'egp' ? plan.priceEGP : `$${plan.priceUSD}`}
                      </span>
                      <span className="text-sm font-bold uppercase text-zinc-400">
                        {currency === 'egp' ? t.pricing.currencyToggle.egp : 'USD'} / {plan.duration}
                      </span>
                    </div>

                    {/* Features */}
                    <ul className="mt-6 space-y-3.5">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-zinc-200">
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-[#E50914]/20 text-[#ff3b47] flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => openModal(`${plan.name} (${plan.duration})`)}
                    className={`mt-8 w-full py-4 rounded-xl font-extrabold text-sm uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      plan.popular
                        ? 'bg-[#E50914] hover:bg-[#ff1e2d] text-white shadow-[0_0_28px_rgba(229,9,20,0.5)]'
                        : 'bg-white/10 hover:bg-[#E50914] text-white'
                    }`}
                  >
                    <span>{t.pricing.cta}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* INTERACTIVE MACRO & CALORIE CALCULATOR                */}
      {/* ===================================================== */}
      <MacroCalculator
        t={t}
        onApplyWithMacros={(macroSummary) => openModal('', macroSummary)}
      />

      {/* ===================================================== */}
      {/* FAQ ACCORDION                                         */}
      {/* ===================================================== */}
      <section id="faq" className="py-20 sm:py-24 relative bg-[#08080c] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#ff3b47]">
              {t.faq.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl uppercase text-white">
              {t.faq.title}{' '}
              <span className="text-[#E50914] text-glow">{t.faq.titleAccent}</span>
            </h2>
          </div>

          <div className="space-y-4">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isOpen
                      ? 'bg-[#121218] border-[#E50914]/60'
                      : 'bg-[#0d0d12] border-white/10 hover:border-white/20'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-start cursor-pointer"
                  >
                    <span className="font-bold text-base sm:text-lg text-white">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#E50914] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-sm sm:text-base text-zinc-400 leading-relaxed border-t border-white/5 pt-4">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* FINAL HIGH-CONVERTING CTA BANNER                      */}
      {/* ===================================================== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto relative rounded-3xl overflow-hidden border border-[#E50914]/45 bg-gradient-to-br from-[#2a0306] via-[#0e0a0d] to-[#050507] p-10 sm:p-16 text-center shadow-[0_0_80px_rgba(229,9,20,0.25)]">
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#E50914]/30 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#E50914]/25 blur-[100px]" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#E50914]/20 border border-[#E50914]/40 text-[#ff4d57] text-xs font-extrabold uppercase tracking-widest mb-4">
              {t.ctaBanner.eyebrow}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase text-white leading-tight">
              {t.ctaBanner.title}
            </h2>
            <p className="mt-4 text-zinc-300 text-base sm:text-lg">{t.ctaBanner.subtitle}</p>
            <button
              onClick={() => openModal()}
              className="mt-8 inline-flex items-center gap-2.5 px-9 py-4 rounded-xl bg-[#E50914] hover:bg-[#ff1e2d] text-white font-extrabold text-sm uppercase tracking-widest shadow-[0_0_36px_rgba(229,9,20,0.6)] transition-all cursor-pointer"
            >
              <Flame className="w-5 h-5" />
              {t.ctaBanner.button}
            </button>
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* FOOTER                                                */}
      {/* ===================================================== */}
      <footer className="border-t border-white/10 bg-[#040406] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <HustleLogo className="h-10 w-auto" />
            <p className="text-xs sm:text-sm text-zinc-500 max-w-sm text-center md:text-start">
              {t.footer.tagline}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-white/5 hover:bg-[#E50914] text-zinc-300 hover:text-white transition-all"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://wa.me/201157753782?text=Hello%20Hustle%20Fitness!%20I%20want%20to%20inquire%20about%20online%20coaching."
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-white/5 hover:bg-emerald-600 text-zinc-300 hover:text-white transition-all"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <a
              href="#home"
              className="p-3 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-all"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-white/5 text-center text-xs text-zinc-600">
          © {new Date().getFullYear()} HUSTLE FITNESS. {t.footer.rights}
        </div>
      </footer>

      {/* ===================================================== */}
      {/* TRANSFORMATION LIGHTBOX MODAL                         */}
      {/* ===================================================== */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-2xl overflow-hidden border border-[#E50914]/50 bg-[#0b0b0f] shadow-[0_0_60px_rgba(229,9,20,0.35)]"
            >
              <button
                onClick={() => setLightboxImg(null)}
                className="absolute top-3 end-3 z-10 p-2 rounded-full bg-black/75 hover:bg-[#E50914] text-white transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxImg.image}
                alt={lightboxImg.title}
                className="w-full max-h-[75vh] object-contain bg-black"
              />
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#0c0c10]">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#ff3b47]">
                    {lightboxImg.duration} • {lightboxImg.category}
                  </span>
                  <h4 className="font-display text-2xl uppercase text-white">{lightboxImg.title}</h4>
                </div>
                <span className="text-xs font-semibold text-zinc-300">{lightboxImg.metrics}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Quick WhatsApp Button */}
      <a
        href="https://wa.me/201157753782?text=Hello%20Hustle%20Fitness!%20I%20want%20to%20start%20my%20transformation."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 end-5 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-[0_8px_30px_rgba(16,185,129,0.45)] hover:scale-105 transition-all"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Coaching Application Modal */}
      <ApplicationModal
        isOpen={modalState.open}
        onClose={() => setModalState({ open: false, plan: '', notes: '' })}
        t={t}
        initialPlan={modalState.plan}
        initialNotes={modalState.notes}
      />
    </div>
  )
}
