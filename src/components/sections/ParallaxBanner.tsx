'use client'

import { useLang } from '@/contexts/LanguageContext'

export default function ParallaxBanner() {
  const { t } = useLang()

  return (
    <section
      className="parallax-section relative py-24 px-4 md:px-8 text-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1A1A1A 0%, #2C0A0A 50%, #CC2020 100%)',
        backgroundAttachment: 'fixed',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
      }}
    >
      {/* Grid overlay */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'repeating-linear-gradient(90deg,rgba(255,255,255,0.04) 0,rgba(255,255,255,0.04) 1px,transparent 1px,transparent 48px),repeating-linear-gradient(0deg,rgba(255,255,255,0.04) 0,rgba(255,255,255,0.04) 1px,transparent 1px,transparent 48px)',
        pointerEvents: 'none',
      }} />
      {/* Red glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at center, rgba(204,32,32,0.3) 0%, transparent 70%)',
      }} />

      <div className="relative max-w-3xl mx-auto">
        <h2 className="font-black text-white text-[clamp(24px,4vw,48px)] leading-[1.1] mb-4" style={{ fontFamily: 'var(--font-montserrat)' }}>
          {t('parallax.title')}
        </h2>
        <p className="text-[17px] mb-8" style={{ color: 'rgba(255,255,255,0.7)' }}>
          {t('parallax.sub')}
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a href="#contact"
            onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="px-7 py-4 rounded-lg text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
            style={{ background: '#CC2020', boxShadow: '0 6px 22px rgba(204,32,32,0.4)' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#A81A1A')}
            onMouseLeave={e => (e.currentTarget.style.background = '#CC2020')}
          >
            {t('parallax.cta1')}
          </a>
          <a href="#contact"
            onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="px-7 py-4 rounded-lg text-[15px] font-semibold transition-all duration-200"
            style={{ background: 'rgba(255,255,255,0.1)', border: '1.5px solid rgba(255,255,255,0.3)', color: '#fff' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
          >
            {t('parallax.cta2')}
          </a>
        </div>
      </div>
    </section>
  )
}
