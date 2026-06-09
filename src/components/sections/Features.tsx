'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/contexts/LanguageContext'

const FEATS = [
  { icon: '🏗️', titleKey: 'feat.1.title', descKey: 'feat.1.desc' },
  { icon: '📐', titleKey: 'feat.2.title', descKey: 'feat.2.desc' },
  { icon: '🔒', titleKey: 'feat.3.title', descKey: 'feat.3.desc' },
  { icon: '💡', titleKey: 'feat.4.title', descKey: 'feat.4.desc' },
  { icon: '☕', titleKey: 'feat.5.title', descKey: 'feat.5.desc' },
  { icon: '🛣️', titleKey: 'feat.6.title', descKey: 'feat.6.desc' },
]

export default function Features() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLang()

  return (
    <section id="advantages" style={{ background: '#F9F9F9' }}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <p className="text-[12px] font-semibold tracking-[.14em] uppercase mb-2" style={{ color: '#CC2020' }}>
            {t('feat.label')}
          </p>
          <h2 className="font-extrabold text-[clamp(22px,3vw,36px)] leading-[1.2]" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>
            {t('feat.title')}
          </h2>
          <p className="mt-3 text-[15px] max-w-[520px] mx-auto" style={{ color: '#6B7280' }}>
            {t('feat.sub')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {FEATS.map((f, i) => (
            <motion.div
              key={f.titleKey}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="rounded-xl p-7 transition-all duration-200 cursor-default"
              style={{ background: '#fff', border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(204,32,32,0.1)'
                e.currentTarget.style.borderColor = '#CC2020'
                e.currentTarget.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.04)'
                e.currentTarget.style.borderColor = '#E5E7EB'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div className="w-[52px] h-[52px] rounded-xl flex items-center justify-center text-[24px] mb-5"
                style={{ background: '#FDECEA', border: '1px solid #F5C2C2' }}>
                {f.icon}
              </div>
              <h3 className="font-bold text-[16px] mb-2" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>
                {t(f.titleKey)}
              </h3>
              <p className="text-[14px] leading-[1.65]" style={{ color: '#6B7280' }}>
                {t(f.descKey)}
              </p>
              <div className="mt-4">
                <a href="#contact" className="text-[13px] font-semibold transition-colors duration-150" style={{ color: '#CC2020' }}>
                  {t('feat.more')}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
