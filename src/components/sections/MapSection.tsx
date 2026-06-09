'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const FACTS = [
  '45 min from Heydar Aliyev International Airport',
  'Direct rail access to Baku–Tbilisi–Kars corridor',
  'Connected to Caspian Sea port terminals',
  'Inside Alat Free Economic Zone',
]

export default function MapSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-24 px-6 md:px-12" style={{ background: '#07101F' }}>
      <div ref={ref} className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Map visual */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative h-[320px] rounded-[20px] overflow-hidden flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg,#0a1a3a 0%,#0d2260 50%,#0a1a3a 100%)',
            border: '1px solid rgba(26,79,214,.25)',
          }}
        >
          {/* Dot grid */}
          {[
            { top: '18%', left: '28%' }, { top: '32%', left: '62%' },
            { top: '60%', left: '22%' }, { top: '68%', left: '72%' },
            { top: '14%', left: '78%' }, { top: '80%', left: '45%' },
          ].map((pos, i) => (
            <div
              key={i}
              className="absolute w-[5px] h-[5px] rounded-full"
              style={{ ...pos, background: 'rgba(26,79,214,.4)' }}
            />
          ))}

          {/* Route arc */}
          <div
            className="absolute"
            style={{
              top: '28%', left: '14%', width: '72%', height: '42%',
              border: '1px dashed rgba(26,79,214,.28)', borderRadius: '50%',
            }}
          />

          {/* Location pin */}
          <div className="absolute flex flex-col items-center gap-1.5" style={{ top: '44%', left: '50%', transform: 'translate(-50%,-50%)' }}>
            <div
              className="w-[46px] h-[46px] rounded-full flex items-center justify-center text-[20px] pin-ripple"
              style={{ background: 'linear-gradient(135deg,#FF7A00,#FF9B00)' }}
            >
              📍
            </div>
            <div
              className="px-3 py-1.5 rounded-[8px] text-[12px] font-semibold whitespace-nowrap"
              style={{
                background: 'rgba(5,12,31,.88)',
                border: '1px solid rgba(255,122,0,.3)',
                color: '#FF7A00',
              }}
            >
              AzBond · Baku FEZ
            </div>
          </div>

          {/* Corner label */}
          <div
            className="absolute bottom-4 left-4 text-[11px] font-semibold tracking-wide uppercase"
            style={{ color: 'rgba(26,79,214,.6)' }}
          >
            Azerbaijan · Caspian Region
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="text-[11px] font-semibold tracking-[.15em] uppercase mb-3.5" style={{ color: '#FF7A00' }}>
            Location
          </p>
          <h2
            className="font-extrabold text-white text-[clamp(24px,2.8vw,36px)] leading-[1.2] mb-5"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            Strategically Located<br />in Baku, Azerbaijan
          </h2>
          <p className="text-[15px] leading-[1.7] mb-8" style={{ color: 'rgba(255,255,255,.48)' }}>
            Positioned at the heart of the Silk Road corridor — connecting Europe, Central Asia, and the Middle East through world-class infrastructure.
          </p>

          <ul className="space-y-3 mb-9">
            {FACTS.map((f) => (
              <li key={f} className="flex items-start gap-3 text-[14px]" style={{ color: 'rgba(255,255,255,.58)' }}>
                <span className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: '#FF7A00' }} />
                {f}
              </li>
            ))}
          </ul>

          <button
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold transition-all duration-250"
            style={{ background: 'transparent', border: '1.5px solid rgba(26,79,214,.45)', color: '#1A4FD6' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(26,79,214,.12)'; e.currentTarget.style.borderColor = '#1A4FD6' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(26,79,214,.45)' }}
          >
            Get Directions →
          </button>
        </motion.div>
      </div>
    </section>
  )
}
