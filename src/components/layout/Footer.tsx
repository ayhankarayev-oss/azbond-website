'use client'

import { useState, useEffect } from 'react'
import { useLang } from '@/contexts/LanguageContext'
import { loadAdminContent } from '@/lib/adminContent'

const NAV_LINKS = [
  { key: 'nav.about', id: 'about' },
  { key: 'nav.services', id: 'services' },
  { key: 'nav.advantages', id: 'features' },
  { key: 'nav.pricing', id: 'pricing' },
  { key: 'nav.news', id: 'news' },
  { key: 'nav.contact', id: 'contact' },
]

export default function Footer() {
  const { t } = useLang()
  const [email, setEmail] = useState('')
  const [subbed, setSubbed] = useState(false)
  const [content, setContent] = useState(loadAdminContent())

  useEffect(() => { setContent(loadAdminContent()) }, [])

  function handleSubscribe(e: { preventDefault: () => void }) {
    e.preventDefault()
    if (email) setSubbed(true)
  }

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer style={{ background: '#1A1A1A', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">

          {/* Col 1: Brand + social */}
          <div>
            <a href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-[38px] h-[38px] rounded-[9px] flex items-center justify-center text-white text-[13px] font-black"
                style={{ background: 'linear-gradient(135deg,#CC2020,#1A1A1A)', fontFamily: 'var(--font-montserrat)' }}>
                az
              </div>
              <span className="text-[20px] font-black" style={{ fontFamily: 'var(--font-montserrat)' }}>
                <span style={{ color: '#CC2020' }}>Az</span><span style={{ color: '#fff' }}>Bond</span>
              </span>
            </a>
            <p className="text-[13px] leading-[1.75] mb-6" style={{ color: 'rgba(255,255,255,0.38)' }}>
              {t('footer.desc')}
            </p>
            <div className="flex gap-2">
              {[
                { l: 'WA', href: `https://wa.me/${content.whatsapp.replace(/\D/g,'')}` },
                { l: 'FB', href: '#' },
                { l: 'IG', href: '#' },
                { l: 'YT', href: '#' },
              ].map(s => (
                <a key={s.l} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-[34px] h-[34px] rounded-[8px] flex items-center justify-center text-[11px] font-bold transition-all duration-150"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.45)' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(204,32,32,0.25)'
                    e.currentTarget.style.borderColor = 'rgba(204,32,32,0.45)'
                    e.currentTarget.style.color = '#fff'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                    e.currentTarget.style.color = 'rgba(255,255,255,0.45)'
                  }}
                >{s.l}</a>
              ))}
            </div>
          </div>

          {/* Col 2: Links + contact */}
          <div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-[11px] font-bold tracking-[.1em] uppercase mb-4" style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-montserrat)' }}>
                  {t('footer.links')}
                </h4>
                <ul className="space-y-2.5">
                  {NAV_LINKS.map(l => (
                    <li key={l.key}>
                      <a href={`#${l.id}`}
                        onClick={e => { e.preventDefault(); scrollTo(l.id) }}
                        className="text-[13px] transition-colors duration-150" style={{ color: 'rgba(255,255,255,0.35)' }}
                        onMouseEnter={e => (e.currentTarget.style.color = '#CC2020')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
                      >{t(l.key)}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[11px] font-bold tracking-[.1em] uppercase mb-4" style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-montserrat)' }}>
                  {t('footer.contact')}
                </h4>
                <ul className="space-y-3">
                  {[
                    { icon: '📞', val: content.phone },
                    { icon: '✉️', val: content.email },
                    { icon: '📍', val: 'Bakı, Azərbaycan' },
                  ].map(c => (
                    <li key={c.val} className="flex items-start gap-2">
                      <span className="text-[14px] mt-0.5">{c.icon}</span>
                      <span className="text-[13px]" style={{ color: 'rgba(255,255,255,0.38)' }}>{c.val}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Col 3: Newsletter */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[.1em] uppercase mb-4" style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-montserrat)' }}>
              {t('footer.newsletter')}
            </h4>
            <p className="text-[13px] leading-[1.65] mb-4" style={{ color: 'rgba(255,255,255,0.35)' }}>
              {t('footer.newsletter.desc')}
            </p>
            {subbed ? (
              <div className="py-3 px-4 rounded-xl text-[13px] font-semibold" style={{ background: 'rgba(0,200,100,0.1)', border: '1px solid rgba(0,200,100,0.25)', color: '#4ADE80' }}>
                {t('footer.subscribed')}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder={t('footer.newsletter.placeholder')}
                  className="px-4 py-3 rounded-xl text-[13px] outline-none transition-all duration-150"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.1)', color: '#fff' }}
                  onFocus={e => (e.currentTarget.style.borderColor = 'rgba(204,32,32,0.5)')}
                  onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
                />
                <button type="submit"
                  className="py-3 rounded-xl text-[13px] font-semibold text-white transition-all duration-150"
                  style={{ background: '#CC2020' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#A81A1A')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#CC2020')}
                >
                  {t('footer.subscribe')}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom strip */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.22)' }}>
            {t('footer.rights')}
          </p>
          <p className="text-[12px] flex gap-4" style={{ color: 'rgba(255,255,255,0.22)' }}>
            <span className="cursor-pointer hover:text-white transition-colors">{t('footer.privacy')}</span>
            <span>·</span>
            <span className="cursor-pointer hover:text-white transition-colors">{t('footer.terms')}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
