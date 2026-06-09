'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/contexts/LanguageContext'

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLang()
  const [playing, setPlaying] = useState(false)

  const BULLETS = ['about.bullet1','about.bullet2','about.bullet3','about.bullet4','about.bullet5']

  return (
    <section id="about" style={{ background: '#fff' }}>
      <div ref={ref} className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[12px] font-semibold tracking-[.14em] uppercase mb-2" style={{ color: '#CC2020' }}>
              {t('about.label')}
            </p>
            <h2 className="font-extrabold text-[clamp(22px,3vw,36px)] leading-[1.2] mb-5" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>
              {t('about.title')}
            </h2>
            <p className="text-[15px] leading-[1.75] mb-4" style={{ color: '#6B7280' }}>{t('about.desc1')}</p>
            <p className="text-[15px] leading-[1.75] mb-7" style={{ color: '#6B7280' }}>{t('about.desc2')}</p>
            <ul className="space-y-2.5 mb-8">
              {BULLETS.map(k => (
                <li key={k} className="flex items-start gap-3 text-[14px]" style={{ color: '#333' }}>
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5"
                    style={{ background: '#FDECEA', color: '#CC2020' }}>✓</span>
                  {t(k)}
                </li>
              ))}
            </ul>
            <a href="#contact"
              onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-[14px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: '#CC2020', boxShadow: '0 4px 14px rgba(204,32,32,0.28)' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#A81A1A')}
              onMouseLeave={e => (e.currentTarget.style.background = '#CC2020')}
            >{t('about.cta')}</a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div
              className="relative rounded-2xl overflow-hidden cursor-pointer select-none"
              style={{ aspectRatio: '16/10', background: 'linear-gradient(135deg,#1A1A1A 0%,#2C0A0A 50%,#CC2020 100%)' }}
              onClick={() => setPlaying(!playing)}
            >
              <div className="absolute inset-0" style={{
                backgroundImage: 'repeating-linear-gradient(90deg,rgba(255,255,255,0.04) 0,rgba(255,255,255,0.04) 1px,transparent 1px,transparent 40px),repeating-linear-gradient(0deg,rgba(255,255,255,0.04) 0,rgba(255,255,255,0.04) 1px,transparent 1px,transparent 40px)',
              }} />
              {/* Warehouse shapes */}
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center gap-3 px-6">
                <div className="rounded-t-sm" style={{ width:'35%',height:'55%',background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.12)' }} />
                <div className="rounded-t-sm" style={{ width:'45%',height:'72%',background:'rgba(255,255,255,0.09)',border:'1px solid rgba(255,255,255,0.14)' }} />
                <div className="rounded-t-sm" style={{ width:'25%',height:'42%',background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.09)' }} />
              </div>
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-[11px] font-bold text-white" style={{ background:'rgba(204,32,32,0.6)',backdropFilter:'blur(6px)',border:'1px solid rgba(204,32,32,0.4)' }}>
                📍 Bakı, Azərbaycan
              </div>
              {!playing && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[66px] h-[66px] rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                    style={{ background:'#CC2020',boxShadow:'0 0 0 8px rgba(204,32,32,0.25),0 8px 30px rgba(0,0,0,0.4)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" style={{ marginLeft:'3px' }}><polygon points="5,3 19,12 5,21"/></svg>
                  </div>
                  <span className="absolute bottom-5 text-[12px] font-semibold" style={{ color:'rgba(255,255,255,0.8)' }}>{t('about.video')}</span>
                </div>
              )}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[['12 km', 'about.fact1'],['24/7','about.fact2'],['ISO','about.fact3']].map(([val,lbl]) => (
                <div key={lbl} className="text-center py-3 px-2 rounded-xl" style={{ background:'#F9F9F9',border:'1px solid #E5E7EB' }}>
                  <div className="font-extrabold text-[18px]" style={{ color:'#CC2020',fontFamily:'var(--font-montserrat)' }}>{val}</div>
                  <div className="text-[11px] mt-0.5" style={{ color:'#6B7280' }}>{t(lbl)}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
