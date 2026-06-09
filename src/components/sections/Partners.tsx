'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const LOGOS = ['AZAL CARGO', 'SILK WAY', 'SOCAR', 'MAERSK AZ', 'DHL EXPRESS', 'BAKU FEZ', 'ADY CARGO', 'CASPIAN LINE']

const TESTIMONIALS = [
  {
    quote: '"AzBond reduced our customs clearance time from 5 days to 48 hours. The real-time dashboard changed how we manage inventory."',
    name: 'Anar Karimov',
    role: 'Head of Logistics · SOCAR',
    initials: 'AK',
  },
  {
    quote: '"Seamless onboarding, professional team, and the bonded storage solution saved significant working capital on duty deferrals."',
    name: 'Sara Fathi',
    role: 'Supply Chain Director · Global Foods',
    initials: 'SF',
  },
  {
    quote: '"The Silk Road positioning is unmatched. AzBond is our hub for all Central Asia distribution — reliable, fast, fully compliant."',
    name: 'Mirza Rustam',
    role: 'CEO · Trans-Caspian Trade',
    initials: 'MR',
  },
]

export default function Partners() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <section id="partners" className="py-20 px-6 md:px-12" style={{ borderTop: '1px solid rgba(255,255,255,.05)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-[11px] font-semibold tracking-[.15em] uppercase mb-3.5" style={{ color: '#FF7A00' }}>
            Trusted By
          </p>
          <h2
            className="font-extrabold text-white text-[clamp(24px,3vw,38px)]"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            Our Partners &amp; Clients
          </h2>
        </motion.div>

        {/* Marquee */}
        <div className="overflow-hidden marquee-mask mb-16">
          <div className="animate-marquee flex gap-5" style={{ width: 'max-content' }}>
            {[...LOGOS, ...LOGOS].map((name, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[148px] h-[52px] rounded-[10px] flex items-center justify-center text-[12px] font-bold tracking-[.05em] cursor-pointer transition-all duration-300"
                style={{
                  background: 'rgba(255,255,255,.04)',
                  border: '1px solid rgba(255,255,255,.08)',
                  color: 'rgba(255,255,255,.28)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,.08)'
                  e.currentTarget.style.color = 'rgba(255,255,255,.7)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,.15)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,.04)'
                  e.currentTarget.style.color = 'rgba(255,255,255,.28)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,.08)'
                }}
              >
                {name}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 + 0.3 }}
              className="rounded-[18px] p-7 transition-all duration-300 hover:-translate-y-1"
              style={{
                background: 'rgba(255,255,255,.03)',
                border: '1px solid rgba(255,255,255,.07)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,.055)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,.03)' }}
            >
              <p className="text-[14px] italic leading-[1.7] mb-5" style={{ color: 'rgba(255,255,255,.55)' }}>
                {t.quote}
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-[40px] h-[40px] rounded-full flex items-center justify-center text-[14px] font-bold text-white flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg,#1A4FD6,#FF7A00)', fontFamily: 'var(--font-montserrat)' }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-[14px] text-white">{t.name}</p>
                  <p className="text-[12px]" style={{ color: 'rgba(255,255,255,.38)' }}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
