'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { useLang } from '@/contexts/LanguageContext'
import { loadAdminContent, type NewsItem } from '@/lib/adminContent'

export default function News() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLang()
  const [items, setItems] = useState<NewsItem[]>([])

  useEffect(() => {
    const c = loadAdminContent()
    setItems(c.news)
  }, [])

  function fmtDate(d: string) {
    try {
      return new Date(d).toLocaleDateString('az-AZ', { year: 'numeric', month: 'long', day: 'numeric' })
    } catch { return d }
  }

  if (!items.length) return null

  return (
    <section id="news" style={{ background: '#F9F9F9' }}>
      <div ref={ref} className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <p className="text-[12px] font-semibold tracking-[.14em] uppercase mb-2" style={{ color: '#CC2020' }}>
            {t('news.label')}
          </p>
          <h2 className="font-extrabold text-[clamp(22px,3vw,36px)]" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>
            {t('news.title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-xl overflow-hidden flex flex-col transition-all duration-200"
              style={{ background: '#fff', border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(204,32,32,0.1)'; e.currentTarget.style.borderColor = '#CC2020' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.04)'; e.currentTarget.style.borderColor = '#E5E7EB' }}
            >
              {/* Red top accent */}
              <div style={{ height: '4px', background: 'linear-gradient(90deg, #CC2020, #FF4444)', flexShrink: 0 }} />

              {/* Cover image */}
              {item.imageUrl && (
                <div style={{ height: '160px', overflow: 'hidden', flexShrink: 0 }}>
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                </div>
              )}

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {item.tag && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: '#CC2020' }}>
                      {item.tag}
                    </span>
                  )}
                  <span className="text-[11px] font-semibold" style={{ color: '#9CA3AF' }}>{fmtDate(item.date)}</span>
                </div>
                <h3 className="font-bold text-[16px] mb-2 leading-[1.3]" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>
                  {item.title}
                </h3>
                <p className="text-[13px] leading-[1.65] mb-4 flex-1" style={{ color: '#6B7280' }}>
                  {item.excerpt}
                </p>
                <Link
                  href={`/news/${item.id}`}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold transition-colors duration-150"
                  style={{ color: '#CC2020', textDecoration: 'none' }}
                >
                  {t('news.read')} <span style={{ fontSize: '16px' }}>›</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
