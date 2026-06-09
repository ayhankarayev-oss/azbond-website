'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function CTABanner() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="contact"
      className="relative py-24 px-6 md:px-12 text-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg,#0D1B3E 0%,rgba(26,79,214,.28) 50%,rgba(255,122,0,.12) 100%)',
        borderTop: '1px solid rgba(26,79,214,.2)',
      }}
    >
      {/* Center glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          width: 600, height: 400, borderRadius: '50%',
          background: 'radial-gradient(ellipse,rgba(26,79,214,.15),transparent 70%)',
        }}
      />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="relative max-w-3xl mx-auto"
      >
        <h2
          className="font-black text-white text-[clamp(26px,4vw,50px)] leading-[1.1] mb-4"
          style={{ fontFamily: 'var(--font-montserrat)' }}
        >
          Ready to Streamline<br />Your Supply Chain?
        </h2>
        <p className="text-[17px] mb-10" style={{ color: 'rgba(255,255,255,.48)' }}>
          Our team responds within 2 business hours.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3.5 justify-center mb-10">
          <button
            className="flex items-center gap-2 px-8 py-4 rounded-full text-[15px] font-semibold text-white transition-all duration-250 hover:scale-105"
            style={{ background: 'linear-gradient(135deg,#FF7A00,#FF9B00)', boxShadow: '0 8px 28px rgba(255,122,0,.35)' }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 12px 38px rgba(255,122,0,.52)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 8px 28px rgba(255,122,0,.35)')}
          >
            Request a Quote →
          </button>
          <button
            className="px-8 py-4 rounded-full text-[15px] font-semibold text-white transition-all duration-250 hover:bg-white/10"
            style={{ border: '1.5px solid rgba(255,255,255,.28)' }}
          >
            Contact Us
          </button>
        </div>

        {/* Contact row */}
        <div className="flex flex-wrap gap-8 justify-center">
          {[
            { icon: '📞', text: '+994 12 XXX XX XX' },
            { icon: '✉️', text: 'info@azbond.az' },
            { icon: '📍', text: 'Baku, Azerbaijan' },
          ].map((c) => (
            <div key={c.text} className="flex items-center gap-2 text-[14px]" style={{ color: 'rgba(255,255,255,.45)' }}>
              <span>{c.icon}</span>
              <span>{c.text}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
