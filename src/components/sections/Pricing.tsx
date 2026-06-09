'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/contexts/LanguageContext'

const PLANS = [
  {
    nameKey:'price.plan1', unitKey:'price.unit1', price:'2.50',
    items:['Minimum 100 m²','Ramp girişi','Yüksək tavan (10–14 m)','Elektrik & su ayrı','Gündəlik/aylıq','24/7 mühafizə'],
    color:'#1A1A1A', highlight:false,
  },
  {
    nameKey:'price.plan2', unitKey:'price.unit2', price:'15',
    items:['Minimum 30 m²','Tam döşənmiş variant','1 Gbps internet','Konfrans otağı (5 saat/ay)','Resepşn xidməti','Kommunal daxildir'],
    color:'#CC2020', highlight:true,
  },
]

export default function Pricing() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLang()

  return (
    <section id="pricing" style={{ background:'#F9F9F9' }}>
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-20">
        <motion.div ref={ref} initial={{ opacity:0,y:20 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.55 }} className="text-center mb-12">
          <p className="text-[12px] font-semibold tracking-[.14em] uppercase mb-2" style={{ color:'#CC2020' }}>{t('price.label')}</p>
          <h2 className="font-extrabold text-[clamp(22px,3vw,36px)] leading-[1.2]" style={{ color:'#1A1A1A',fontFamily:'var(--font-montserrat)' }}>{t('price.title')}</h2>
          <p className="mt-3 text-[15px]" style={{ color:'#6B7280' }}>{t('price.sub')}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PLANS.map((p,i) => (
            <motion.div key={p.nameKey} initial={{ opacity:0,y:28 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.55,delay:i*0.1 }}
              className="rounded-2xl p-8 relative"
              style={{ background:'#fff', border:p.highlight?`2px solid ${p.color}`:'1px solid #E5E7EB', boxShadow:p.highlight?`0 8px 30px ${p.color}22`:'0 2px 8px rgba(0,0,0,0.05)' }}
            >
              {p.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-bold text-white" style={{ background:p.color }}>
                  {t('price.popular')}
                </div>
              )}
              <div className="mb-6">
                <div className="w-[46px] h-[46px] rounded-xl flex items-center justify-center text-[22px] mb-4" style={{ background:'#FDECEA' }}>
                  {i===0?'🏭':'🏢'}
                </div>
                <h3 className="font-bold text-[18px] mb-1" style={{ color:'#1A1A1A',fontFamily:'var(--font-montserrat)' }}>{t(p.nameKey)}</h3>
                <div className="flex items-baseline gap-1.5 mt-3">
                  <span className="font-black text-[38px]" style={{ color:p.color,fontFamily:'var(--font-montserrat)' }}>{p.price} ₼</span>
                  <span className="text-[14px]" style={{ color:'#6B7280' }}>/ {t(p.unitKey)}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {p.items.map(item => (
                  <li key={item} className="flex items-center gap-2.5 text-[14px]" style={{ color:'#333' }}>
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0" style={{ background:'#FDECEA',color:'#CC2020' }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#contact"
                onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior:'smooth' }) }}
                className="block text-center py-3.5 rounded-xl text-[15px] font-semibold transition-all duration-200"
                style={{ background:p.highlight?p.color:'transparent',color:p.highlight?'#fff':p.color,border:`2px solid ${p.color}` }}
                onMouseEnter={e => { e.currentTarget.style.background=p.color; e.currentTarget.style.color='#fff' }}
                onMouseLeave={e => { e.currentTarget.style.background=p.highlight?p.color:'transparent'; e.currentTarget.style.color=p.highlight?'#fff':p.color }}
              >{t('price.cta')}</a>
            </motion.div>
          ))}
        </div>
        <motion.p initial={{ opacity:0 }} animate={inView?{opacity:1}:{}} transition={{ delay:0.4 }}
          className="text-center text-[13px] mt-6" style={{ color:'#9CA3AF' }}>
          {t('price.note')}
        </motion.p>
      </div>
    </section>
  )
}
