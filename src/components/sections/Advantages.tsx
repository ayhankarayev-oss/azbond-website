'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const CARDS = [
  {
    icon: '🛡️',
    title: 'Security',
    desc: '24/7 CCTV surveillance, biometric access control, and government-grade bonded status protect your cargo at every stage.',
    detail: 'Our facility operates under Azerbaijani customs authority certification with on-site security personnel, motion detection, and tamper-evident sealing.',
    accent: '#FF7A00',
    iconBg: 'rgba(255,122,0,.12)',
    iconBorder: 'rgba(255,122,0,.22)',
  },
  {
    icon: '⚡',
    title: 'Speed',
    desc: 'Pre-clearance processing, dedicated customs lanes, and direct FEZ connectivity cut your turnaround time in half.',
    detail: 'Standard clearance in 48 hours, express same-day option available. Our pre-registered status with customs authority eliminates most queue delays.',
    accent: '#1A4FD6',
    iconBg: 'rgba(26,79,214,.12)',
    iconBorder: 'rgba(26,79,214,.22)',
  },
  {
    icon: '📋',
    title: 'Compliance',
    desc: 'Full Azerbaijani customs authority certification with real-time regulatory updates and licensed brokers on staff.',
    detail: 'ISO-certified operations, licensed customs brokers, HS code expertise across 200+ commodity categories, and automatic regulatory alert system.',
    accent: '#FF7A00',
    iconBg: 'rgba(255,122,0,.12)',
    iconBorder: 'rgba(255,122,0,.22)',
  },
  {
    icon: '🌐',
    title: 'Reach',
    desc: 'Positioned on the Silk Road corridor with direct connections to Caspian ports, rail, and Heydar Aliyev Airport.',
    detail: 'Gateway to 15+ countries. Direct rail access to Baku–Tbilisi–Kars corridor, Caspian Sea ferry terminals, and 45-min drive to international airport.',
    accent: '#1A4FD6',
    iconBg: 'rgba(26,79,214,.12)',
    iconBorder: 'rgba(26,79,214,.22)',
  },
]

function AdvCard({ card, index }: { card: typeof CARDS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      className="group relative rounded-[20px] p-7 cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-[5px]"
      style={{
        background: 'rgba(255,255,255,.03)',
        border: '1px solid rgba(255,255,255,.07)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,.055)'
        e.currentTarget.style.boxShadow = '0 22px 44px rgba(0,0,0,.4)'
        e.currentTarget.style.borderColor = 'rgba(255,255,255,.12)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,.03)'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'rgba(255,255,255,.07)'
      }}
    >
      {/* Accent bar */}
      <div
        className="absolute top-0 left-0 h-[3px] rounded-t-[20px] transition-all duration-300 w-0 group-hover:w-full"
        style={{ background: card.accent }}
      />

      {/* Icon */}
      <div
        className="w-[54px] h-[54px] rounded-[14px] flex items-center justify-center text-[24px] mb-5"
        style={{ background: card.iconBg, border: `1px solid ${card.iconBorder}` }}
      >
        {card.icon}
      </div>

      <h3
        className="text-[18px] font-bold text-white mb-2.5"
        style={{ fontFamily: 'var(--font-montserrat)' }}
      >
        {card.title}
      </h3>

      <p className="text-[13px] leading-[1.65] mb-0" style={{ color: 'rgba(255,255,255,.42)' }}>
        {card.desc}
      </p>

      {/* Expanded detail on hover */}
      <div
        className="overflow-hidden transition-all duration-300 max-h-0 group-hover:max-h-24"
      >
        <p className="text-[12px] leading-[1.6] mt-3 pt-3" style={{ color: 'rgba(255,255,255,.35)', borderTop: '1px solid rgba(255,255,255,.06)' }}>
          {card.detail}
        </p>
        <a
          href="#services"
          className="inline-flex items-center gap-1.5 mt-2 text-[12px] font-semibold transition-opacity"
          style={{ color: card.accent }}
        >
          Learn more →
        </a>
      </div>
    </motion.div>
  )
}

export default function Advantages() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <section className="py-24 px-6 md:px-12" style={{ background: '#07101F' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[11px] font-semibold tracking-[.15em] uppercase mb-3.5" style={{ color: '#FF7A00' }}>
            Why AzBond
          </p>
          <h2
            className="font-extrabold text-white text-[clamp(26px,3vw,42px)] leading-[1.2]"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            The AzBond Advantage
          </h2>
          <p className="text-[16px] leading-[1.65] mt-4 max-w-[510px] mx-auto" style={{ color: 'rgba(255,255,255,.45)' }}>
            Four pillars that make us Azerbaijan's most trusted bonded warehouse partner.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CARDS.map((c, i) => (
            <AdvCard key={c.title} card={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
