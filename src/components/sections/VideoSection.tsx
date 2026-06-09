'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/contexts/LanguageContext'
import { loadAdminContent } from '@/lib/adminContent'

export default function VideoSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLang()
  const [playing, setPlaying] = useState(false)
  const [content, setContent] = useState(loadAdminContent())

  useEffect(() => { setContent(loadAdminContent()) }, [])

  // Convert youtube watch URL to embed URL
  const embedUrl = content.youtubeUrl
    .replace('watch?v=', 'embed/')
    .replace('youtu.be/', 'youtube.com/embed/')

  const thumbnailId = content.youtubeUrl.match(/(?:v=|embed\/|youtu\.be\/)([^&?/]+)/)?.[1]
  const thumbnailUrl = thumbnailId ? `https://img.youtube.com/vi/${thumbnailId}/maxresdefault.jpg` : null

  return (
    <section id="video" style={{ background: '#1A1A1A' }}>
      <div ref={ref} className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-10"
        >
          <p className="text-[12px] font-semibold tracking-[.14em] uppercase mb-2" style={{ color: '#CC2020' }}>
            {t('video.label')}
          </p>
          <h2 className="font-extrabold text-[clamp(20px,3vw,34px)] text-white" style={{ fontFamily: 'var(--font-montserrat)' }}>
            {t('video.title')}
          </h2>
          <p className="mt-3 text-[15px] max-w-[520px] mx-auto" style={{ color: 'rgba(255,255,255,0.5)' }}>
            {t('video.sub')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mx-auto max-w-4xl rounded-2xl overflow-hidden"
          style={{ aspectRatio: '16/9', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}
        >
          {playing ? (
            <iframe
              src={`${embedUrl}?autoplay=1&rel=0`}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="AzBond Video"
            />
          ) : (
            <div
              className="absolute inset-0 cursor-pointer group"
              onClick={() => setPlaying(true)}
              style={{
                background: thumbnailUrl ? `url(${thumbnailUrl}) center/cover` : 'linear-gradient(135deg,#1A1A1A,#2C0A0A,#CC2020)',
              }}
            >
              {/* Dark overlay */}
              <div className="absolute inset-0 transition-all duration-200 group-hover:bg-black/20" style={{ background: 'rgba(0,0,0,0.4)' }} />

              {/* Grid pattern */}
              <div className="absolute inset-0" style={{
                backgroundImage: 'repeating-linear-gradient(90deg,rgba(255,255,255,0.04) 0,rgba(255,255,255,0.04) 1px,transparent 1px,transparent 48px),repeating-linear-gradient(0deg,rgba(255,255,255,0.04) 0,rgba(255,255,255,0.04) 1px,transparent 1px,transparent 48px)',
              }} />

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div
                    className="w-[72px] h-[72px] rounded-full flex items-center justify-center transition-all duration-200 group-hover:scale-110"
                    style={{ background: '#CC2020', boxShadow: '0 0 0 8px rgba(204,32,32,0.25), 0 8px 30px rgba(0,0,0,0.4)' }}
                  >
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="white" style={{ marginLeft: '3px' }}>
                      <polygon points="5,3 19,12 5,21" />
                    </svg>
                  </div>
                  <span className="text-[13px] font-semibold" style={{ color: 'rgba(255,255,255,0.85)' }}>{t('video.play')}</span>
                </div>
              </div>

              {/* Duration badge */}
              <div className="absolute bottom-4 right-4 px-2.5 py-1 rounded text-[11px] font-semibold text-white" style={{ background: 'rgba(0,0,0,0.7)' }}>
                YouTube
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
