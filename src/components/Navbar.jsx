import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Globe, Flame } from 'lucide-react'
import { HustleLogo } from './HustleLogo'

export default function Navbar({ lang, setLang, t, onOpenModal }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 28)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { href: '#home', label: t.nav.home },
    { href: '#results', label: t.nav.transformations },
    { href: '#coaching', label: t.nav.coaching },
    { href: '#plans', label: t.nav.programs },
    { href: '#calculator', label: t.nav.calculator },
    { href: '#faq', label: t.nav.faq },
  ]

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050507]/88 backdrop-blur-xl border-b border-white/10 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center shrink-0 group focus:outline-none">
          <HustleLogo className="h-9 sm:h-11 w-auto transition-transform duration-300 group-hover:scale-105" />
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-wider text-zinc-300 hover:text-white relative py-1 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#E50914] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#E50914]/60 text-xs font-bold uppercase tracking-wider text-zinc-200 transition-all cursor-pointer"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-[#E50914]" />
            {lang === 'en' ? 'عربي' : 'EN'}
          </button>

          <button
            onClick={() => onOpenModal()}
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 bg-[#E50914] hover:bg-[#ff1e2d] text-white font-bold text-xs uppercase tracking-widest rounded-lg shadow-[0_0_24px_rgba(229,9,20,0.45)] hover:shadow-[0_0_34px_rgba(255,30,45,0.7)] transition-all cursor-pointer"
          >
            <Flame className="w-4 h-4 transition-transform group-hover:scale-110" />
            {t.nav.cta}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-white/15 bg-white/5 text-xs font-bold text-zinc-200 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#E50914]" />
            {lang === 'en' ? 'عربي' : 'EN'}
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="p-2 rounded-lg border border-white/15 bg-white/5 text-white hover:border-[#E50914] transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#0a0a0e]/95 backdrop-blur-xl border-b border-white/10"
          >
            <div className="px-5 py-5 flex flex-col gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-3 rounded-lg text-sm font-bold uppercase tracking-wider text-zinc-200 hover:bg-white/5 hover:text-[#E50914] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false)
                  onOpenModal()
                }}
                className="mt-2 w-full py-3.5 bg-[#E50914] hover:bg-[#ff1e2d] text-white font-bold text-sm uppercase tracking-widest rounded-lg shadow-[0_0_24px_rgba(229,9,20,0.45)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Flame className="w-4 h-4" />
                {t.nav.cta}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
