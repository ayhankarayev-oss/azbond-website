'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/contexts/LanguageContext'

const SVCS = [
  { icon:'🏭', tk:'svc.1.title', dk:'svc.1.desc', features:['500–5,000 m²','Soyuducu bölmə','Ramp girişi'] },
  { icon:'🏢', tk:'svc.2.title', dk:'svc.2.desc', features:['30–500 m²','1 Gbps internet','Konfrans otağı'] },
  { icon:'📦', tk:'svc.3.title', dk:'svc.3.desc', features:['Forklift (3–10 t)','Gecə növbəsi','Sığortalı'] },
  { icon:'📄', tk:'svc.4.title', dk:'svc.4.desc', features:['48 saat standart','Ekspres seçim','Çoxölkəli'] },
  { icon:'📊', tk:'svc.5.title', dk:'svc.5.desc', features:['99.8% dəqiqlik','API inteqrasiya','Günlük hesabat'] },
  { icon:'🌾', tk:'svc.6.title', dk:'svc.6.desc', features:['5,000+ m²','Nişanlı bölmələr','Drenaj sistemi'] },
]

export default function Services() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLang()

  return (
    <section id="services" style={{ background:'#fff' }}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <motion.div ref={ref} initial={{ opacity:0,y:20 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.55 }} className="text-center mb-12">
          <p className="text-[12px] font-semibold tracking-[.14em] uppercase mb-2" style={{ color:'#CC2020' }}>{t('svc.label')}</p>
          <h2 className="font-extrabold text-[clamp(22px,3vw,36px)] leading-[1.2]" style={{ color:'#1A1A1A',fontFamily:'var(--font-montserrat)' }}>{t('svc.title')}</h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {SVCS.map((s,i) => (
            <motion.div key={s.tk} initial={{ opacity:0,y:24 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.5,delay:i*0.07 }}
              className="rounded-xl p-7 transition-all duration-200"
              style={{ background:'#fff',border:'1px solid #E5E7EB',boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow='0 8px 28px rgba(204,32,32,0.1)'; e.currentTarget.style.borderColor='#CC2020'; e.currentTarget.style.transform='translateY(-4px)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow='0 1px 4px rgba(0,0,0,0.04)'; e.currentTarget.style.borderColor='#E5E7EB'; e.currentTarget.style.transform='translateY(0)' }}
            >
              <div className="w-[52px] h-[52px] rounded-xl flex items-center justify-center text-[26px] mb-5" style={{ background:'#FDECEA',border:'1px solid #F5C2C2' }}>{s.icon}</div>
              <h3 className="font-bold text-[17px] mb-2" style={{ color:'#1A1A1A',fontFamily:'var(--font-montserrat)' }}>{t(s.tk)}</h3>
              <p className="text-[13px] leading-[1.65] mb-4" style={{ color:'#6B7280' }}>{t(s.dk)}</p>
              <ul className="space-y-1.5 mb-5">
                {s.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-[13px]" style={{ color:'#333' }}>
                    <span className="font-bold" style={{ color:'#CC2020' }}>→</span>{f}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="text-[13px] font-semibold" style={{ color:'#CC2020' }}>{t('svc.more')}</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
