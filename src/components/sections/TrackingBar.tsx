'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PLACEHOLDERS = [
  'Enter shipment ID...',
  'Enter AWB number...',
  'Enter container ref...',
  'Enter booking ID...',
]

export default function TrackingBar() {
  const [idx, setIdx] = useState(0)
  const [value, setValue] = useState('')

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % PLACEHOLDERS.length), 2800)
    return () => clearInterval(t)
  }, [])

  return (
    <div
      id="tracking"
      className="px-6 md:px-12 py-10 flex flex-wrap md:flex-nowrap items-center gap-6 md:gap-8"
      style={{
        background: 'linear-gradient(135deg,#0D1B3E 0%,rgba(26,79,214,.32) 50%,#0D1B3E 100%)',
        borderTop: '1px solid rgba(26,79,214,.25)',
        borderBottom: '1px solid rgba(26,79,214,.25)',
      }}
    >
      {/* Label */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <div
          className="w-[42px] h-[42px] rounded-[10px] flex items-center justify-center text-[20px] flex-shrink-0"
          style={{ background: 'rgba(255,255,255,.07)' }}
        >
          📦
        </div>
        <div>
          <p className="font-semibold text-[15px] text-white">Already a client?</p>
          <p className="text-[12px]" style={{ color: 'rgba(255,255,255,.4)' }}>Access your inventory in real time</p>
        </div>
      </div>

      {/* Input */}
      <div
        className="flex flex-1 min-w-[260px] max-w-[480px] overflow-hidden rounded-[12px]"
        style={{ background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.11)' }}
      >
        <div className="relative flex-1 overflow-hidden">
          <input
            type="text"
            value={value}
            onChange={e => setValue(e.target.value)}
            className="w-full h-full bg-transparent border-none outline-none px-5 py-3.5 text-[14px] text-white"
            style={{ fontFamily: 'var(--font-inter)' }}
            placeholder=""
          />
          {!value && (
            <div className="absolute inset-0 flex items-center px-5 pointer-events-none">
              <AnimatePresence mode="wait">
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="text-[14px]"
                  style={{ color: 'rgba(255,255,255,.28)' }}
                >
                  {PLACEHOLDERS[idx]}
                </motion.span>
              </AnimatePresence>
            </div>
          )}
        </div>
        <button
          className="px-6 text-[14px] font-semibold text-white flex-shrink-0 transition-colors"
          style={{ background: '#FF7A00' }}
          onMouseEnter={e => (e.currentTarget.style.background = '#FF9B00')}
          onMouseLeave={e => (e.currentTarget.style.background = '#FF7A00')}
        >
          Search
        </button>
      </div>

      {/* Login link */}
      <p className="text-[13px] flex-shrink-0 cursor-pointer transition-colors" style={{ color: 'rgba(255,255,255,.42)' }}>
        No account?{' '}
        <span
          className="font-semibold hover:underline"
          style={{ color: '#1A4FD6' }}
        >
          Client Login →
        </span>
      </p>
    </div>
  )
}
