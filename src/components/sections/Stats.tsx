'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const STATS = [
  { value: 12000, suffix: '', label: 'm² Storage Capacity',    display: '12,000' },
  { value: 48,    suffix: 'h',  label: 'Avg. Customs Processing', display: '48'     },
  { value: 99.8,  suffix: '%',  label: 'Inventory Accuracy',     display: '99.8'   },
  { value: 15,    suffix: '+',  label: 'Partner Carriers',        display: '15'     },
]

function Counter({ display, suffix }: { display: string; suffix: string }) {
  return (
    <span
      className="block text-[40px] leading-none font-black mb-2"
      style={{
        fontFamily: 'var(--font-montserrat)',
        background: 'linear-gradient(135deg,#FF7A00,#FF9B00)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}
    >
      {display}{suffix}
    </span>
  )
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div
      ref={ref}
      className="grid grid-cols-2 md:grid-cols-4"
      style={{
        background: 'rgba(26,79,214,.07)',
        borderTop: '1px solid rgba(26,79,214,.15)',
        borderBottom: '1px solid rgba(26,79,214,.15)',
      }}
    >
      {STATS.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: i * 0.12 }}
          className="py-10 px-6 text-center"
          style={{ borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,.05)' : undefined }}
        >
          <Counter display={s.display} suffix={s.suffix} />
          <p className="text-[13px] font-medium" style={{ color: 'rgba(255,255,255,.42)' }}>{s.label}</p>
        </motion.div>
      ))}
    </div>
  )
}
