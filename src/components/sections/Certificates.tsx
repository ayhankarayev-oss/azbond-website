'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/contexts/LanguageContext'
import { loadAdminContent, type Partner } from '@/lib/adminContent'

const CERTS = [
  { code:'ISO 9001',year:'2015',icon:'🏅',tk:'cert.1.title',dk:'cert.1.desc' },
  { code:'ISO 14001',year:'2015',icon:'🌿',tk:'cert.2.title',dk:'cert.2.desc' },
  { code:'ISO 45001',year:'2018',icon:'⛑️',tk:'cert.3.title',dk:'cert.3.desc' },
]

export default function Certificates() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLang()
  const [partners, setPartners] = useState<Partner[]>([])

  useEffect(() => {
    setPartners(loadAdminContent().partners)
  }, [])

  const logos = partners.length ? partners : [
    { id:'1',name:'AZAL CARGO',logoUrl:'',website:'#' },
    { id:'2',name:'SILK WAY',logoUrl:'',website:'#' },
    { id:'3',name:'SOCAR',logoUrl:'',website:'#' },
    { id:'4',name:'MAERSK',logoUrl:'',website:'#' },
    { id:'5',name:'DHL EXPRESS',logoUrl:'',website:'#' },
    { id:'6',name:'BAKU FEZ',logoUrl:'',website:'#' },
    { id:'7',name:'ADY CARGO',logoUrl:'',website:'#' },
    { id:'8',name:'CASPIAN LINE',logoUrl:'',website:'#' },
  ]

  return (
    <section style={{ background:'#fff' }}>
      <div ref={ref} className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <motion.div initial={{ opacity:0,y:20 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.55 }} className="text-center mb-10">
          <p className="text-[12px] font-semibold tracking-[.14em] uppercase mb-2" style={{ color:'#CC2020' }}>{t('cert.label')}</p>
          <h2 className="font-extrabold text-[clamp(20px,2.5vw,32px)]" style={{ color:'#1A1A1A',fontFamily:'var(--font-montserrat)' }}>{t('cert.title')}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {CERTS.map((c,i) => (
            <motion.div key={c.code} initial={{ opacity:0,y:24 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.5,delay:i*0.1 }}
              className="rounded-xl p-6 flex gap-4 items-start" style={{ background:'#F9F9F9',border:'1px solid #E5E7EB' }}
            >
              <div className="w-[52px] h-[52px] rounded-xl flex items-center justify-center text-[24px] flex-shrink-0" style={{ background:'#fff',border:'1px solid #E5E7EB' }}>{c.icon}</div>
              <div>
                <div className="flex items-baseline gap-1.5 mb-1">
                  <span className="font-extrabold text-[16px]" style={{ color:'#CC2020',fontFamily:'var(--font-montserrat)' }}>{c.code}</span>
                  <span className="text-[12px]" style={{ color:'#9CA3AF' }}>:{c.year}</span>
                </div>
                <h3 className="font-semibold text-[13px] mb-1" style={{ color:'#1A1A1A' }}>{t(c.tk)}</h3>
                <p className="text-[12px] leading-[1.6]" style={{ color:'#6B7280' }}>{t(c.dk)}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Partner logos */}
        <div style={{ borderTop:'1px solid #E5E7EB',paddingTop:'40px' }}>
          <p className="text-center text-[12px] font-semibold tracking-[.14em] uppercase mb-8" style={{ color:'#9CA3AF' }}>
            {t('cert.partners')}
          </p>
          <div className="overflow-hidden marquee-mask">
            <div className="animate-marquee flex gap-4" style={{ width:'max-content' }}>
              {[...logos,...logos].map((p,i) => (
                <a key={i} href={p.website} target="_blank" rel="noopener noreferrer"
                  className="flex-shrink-0 h-[52px] px-5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200"
                  style={{ background:'#F9F9F9',border:'1px solid #E5E7EB',textDecoration:'none',whiteSpace:'nowrap' }}
                  onMouseEnter={e => { e.currentTarget.style.background='#fff'; e.currentTarget.style.borderColor='#CC2020' }}
                  onMouseLeave={e => { e.currentTarget.style.background='#F9F9F9'; e.currentTarget.style.borderColor='#E5E7EB' }}
                >
                  {p.logoUrl && <img src={p.logoUrl} alt={p.name} className="h-[28px] w-auto object-contain" />}
                  <span className="text-[11px] font-bold" style={{ color:'#6B7280' }}>{p.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
