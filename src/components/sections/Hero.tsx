'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useLang } from '@/contexts/LanguageContext'
import { loadAdminContent } from '@/lib/adminContent'

// Slide backgrounds (CSS gradient fallbacks when no image provided)
const SLIDE_GRADIENTS = [
  'linear-gradient(135deg, #1A1A1A 0%, #2C0A0A 40%, #CC2020 100%)',
  'linear-gradient(135deg, #0D1117 0%, #1A1A1A 50%, #8B1515 100%)',
  'linear-gradient(135deg, #2C1810 0%, #1A1A1A 60%, #CC2020 100%)',
]

function scrollTo(href: string) {
  const el = document.getElementById(href.replace('#', ''))
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const { t } = useLang()
  const [slide, setSlide] = useState(0)
  const [content, setContent] = useState(loadAdminContent())

  useEffect(() => { setContent(loadAdminContent()) }, [])

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => setSlide(s => (s + 1) % SLIDE_GRADIENTS.length), 4500)
    return () => clearInterval(timer)
  }, [])

  const CATS = [
    { icon: '🏭', titleKey: 'cat.warehouse', descKey: 'cat.warehouse.desc', href: '#services' },
    { icon: '🏢', titleKey: 'cat.office', descKey: 'cat.office.desc', href: '#services' },
    { icon: '📦', titleKey: 'cat.customs', descKey: 'cat.customs.desc', href: '#services' },
    { icon: '📊', titleKey: 'cat.inventory', descKey: 'cat.inventory.desc', href: '#services' },
  ]
  const STATS = [
    { value: '12,000', unit: 'm²', key: 'stat.area' },
    { value: '48',     unit: t('lang') === 'EN' ? 'hrs' : 'saat', key: 'stat.customs' },
    { value: '99.8',   unit: '%',  key: 'stat.accuracy' },
    { value: '15+',    unit: t('lang') === 'EN' ? 'yrs' : 'il',   key: 'stat.exp' },
  ]

  const currentSlide = content.heroSlides[slide]
  const bg = currentSlide?.imageUrl
    ? `url(${currentSlide.imageUrl})`
    : SLIDE_GRADIENTS[slide]

  return (
    <section className="relative overflow-hidden" style={{ minHeight: '92vh', display: 'flex', flexDirection: 'column' }}>
      {/* Sliding background */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          style={{
            background: bg,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </AnimatePresence>

      {/* Primary overlay — gradient: very dark on left (text), moderate on right (cards) */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to right, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.60) 45%, rgba(0,0,0,0.40) 100%)',
      }} />

      {/* Bottom-to-top vignette so stats bar always readable */}
      <div className="absolute bottom-0 left-0 right-0" style={{
        height: '220px',
        background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)',
        backgroundSize: '48px 48px',
      }} />

      {/* Red glow */}
      <div className="absolute pointer-events-none" style={{ top: '-5%', right: '8%', width: '500px', height: '500px', background: 'radial-gradient(circle,rgba(204,32,32,0.25) 0%,transparent 65%)', borderRadius: '50%' }} />

      <div ref={ref} className="relative flex-1 max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-0 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center pb-20 md:pb-24">
          {/* Left content — frosted-glass frame ensures readability on ANY background photo */}
          <div className="rounded-2xl p-6 md:p-8" style={{
            background: 'rgba(0,0,0,0.38)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.10)',
          }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[.1em] uppercase"
              style={{ background: 'rgba(204,32,32,0.35)', border: '1px solid rgba(204,32,32,0.55)', color: '#fff' }}
            >
              <span className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: '#FF6B6B' }} />
              {t('hero.badge')}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-black leading-[1.1] mb-5 text-[clamp(30px,4vw,56px)] text-white"
              style={{ fontFamily: 'var(--font-montserrat)', textShadow: '0 2px 12px rgba(0,0,0,0.7)' }}
            >
              {t('hero.title').includes('<red>') ? (
                <>
                  {t('hero.title').split('<red>')[0]}
                  <span style={{ color: '#FF4444' }}>{t('hero.title').split('<red>')[1]?.split('</red>')[0]}</span>
                  {t('hero.title').split('</red>')[1]}
                </>
              ) : t('hero.title')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[16px] leading-[1.7] mb-8 max-w-[450px]"
              style={{ color: 'rgba(255,255,255,0.88)', textShadow: '0 1px 6px rgba(0,0,0,0.6)' }}
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <a href="#contact"
                onClick={e => { e.preventDefault(); scrollTo('#contact') }}
                className="px-6 py-3.5 rounded-lg text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: '#CC2020', boxShadow: '0 6px 22px rgba(204,32,32,0.5)' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#A81A1A')}
                onMouseLeave={e => (e.currentTarget.style.background = '#CC2020')}
              >{t('hero.cta1')}</a>
              <a href="#about"
                onClick={e => { e.preventDefault(); scrollTo('#about') }}
                className="px-6 py-3.5 rounded-lg text-[15px] font-semibold transition-all duration-200"
                style={{ background: 'rgba(255,255,255,0.12)', border: '1.5px solid rgba(255,255,255,0.35)', color: '#fff' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.22)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
              >{t('hero.cta2')}</a>
            </motion.div>
          </div>

          {/* Right: category cards — frosted glass so text is readable on any photo */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-3"
          >
            {CATS.map((c, i) => (
              <motion.a
                key={c.titleKey}
                href={c.href}
                onClick={e => { e.preventDefault(); scrollTo(c.href) }}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                className="rounded-xl p-5 cursor-pointer transition-all duration-200"
                style={{
                  background: 'rgba(0,0,0,0.42)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(204,32,32,0.40)'; e.currentTarget.style.borderColor = 'rgba(204,32,32,0.6)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.42)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.16)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                <span className="text-[26px] block mb-3">{c.icon}</span>
                <h3 className="font-bold text-[13px] text-white mb-1.5" style={{ fontFamily: 'var(--font-montserrat)', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>{t(c.titleKey)}</h3>
                <p className="text-[11px] leading-[1.5]" style={{ color: 'rgba(255,255,255,0.75)', textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}>{t(c.descKey)}</p>
                <span className="mt-3 inline-block text-[11px] font-semibold" style={{ color: '#FF6B6B' }}>Ətraflı →</span>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Carousel controls */}
        <div className="absolute bottom-20 left-4 md:left-8 flex items-center gap-2">
          {SLIDE_GRADIENTS.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} className={`slider-dot ${i === slide ? 'active' : ''}`} />
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {STATS.map((s, i) => (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
                className="py-5 px-6 text-center"
                style={{ borderRight: i < 3 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}
              >
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-[28px] font-black text-white" style={{ fontFamily: 'var(--font-montserrat)' }}>{s.value}</span>
                  <span className="text-[14px] font-bold" style={{ color: '#CC2020' }}>{s.unit}</span>
                </div>
                <p className="text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.5)' }}>{t(s.key)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
