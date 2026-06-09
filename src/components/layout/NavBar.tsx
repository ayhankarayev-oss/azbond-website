'use client'

import { useState, useEffect } from 'react'
import Logo from '@/components/ui/Logo'
import { useLang } from '@/contexts/LanguageContext'
import { type Lang } from '@/lib/i18n'
import { loadAdminContent } from '@/lib/adminContent'

const LANGS: Lang[] = ['AZ', 'TR', 'EN', 'RU']

const NAV_KEYS = [
  { key: 'nav.about',      href: '#about' },
  { key: 'nav.services',   href: '#services' },
  { key: 'nav.advantages', href: '#advantages' },
  { key: 'nav.pricing',    href: '#pricing' },
  { key: 'nav.news',       href: '#news' },
  { key: 'nav.contact',    href: '#contact' },
]

export default function NavBar() {
  const { lang, setLang, t } = useLang()
  const [open, setOpen] = useState(false)
  const [content, setContent] = useState(loadAdminContent())

  useEffect(() => { setContent(loadAdminContent()) }, [])

  function scrollTo(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault()
    setOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="sticky top-0 z-50">
      {/* ── Blue top info bar ── */}
      <div style={{ background: '#1A1A1A' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex justify-between items-center">
          <div className="hidden md:flex items-center gap-6 text-[12px]" style={{ color: 'rgba(255,255,255,0.85)' }}>
            <a href={`tel:${content.phone}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.61 4.9 2 2 0 0 1 3.59 2.72h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10.09a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 17.92z"/></svg>
              {content.phone}
            </a>
            <a href={`mailto:${content.email}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              {content.email}
            </a>
            <span className="flex items-center gap-1.5" style={{ color: 'rgba(255,255,255,0.55)' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              {t('nav.working')}
            </span>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            {/* Social */}
            <div className="hidden md:flex items-center gap-0.5 mr-1">
              {[
                { l: 'WA', href: `https://wa.me/${content.whatsapp.replace(/\D/g,'')}` },
                { l: 'FB', href: '#' }, { l: 'IG', href: '#' }, { l: 'YT', href: '#' },
              ].map(s => (
                <a key={s.l} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-[24px] h-[24px] rounded flex items-center justify-center text-[9px] font-bold transition-colors duration-150"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#CC2020')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                >{s.l}</a>
              ))}
            </div>
            <div className="hidden md:block w-px h-4" style={{ background: 'rgba(255,255,255,0.15)' }} />
            {/* Language switcher */}
            <div className="flex items-center gap-0.5">
              {LANGS.map(l => (
                <button key={l} onClick={() => setLang(l)}
                  className="px-2.5 py-0.5 rounded text-[11px] font-bold transition-all duration-150"
                  style={{ color: lang === l ? '#1A1A1A' : 'rgba(255,255,255,0.75)', background: lang === l ? '#CC2020' : 'transparent' }}
                >{l}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── White main nav ── */}
      <nav style={{ background: '#fff', borderBottom: '1px solid #E5E7EB', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center h-[68px]">
          <a href="/" className="flex-shrink-0"><Logo size="sm" /></a>

          <div className="hidden md:flex items-center gap-6">
            {NAV_KEYS.map(({ key, href }) => (
              <a key={key} href={href} onClick={e => scrollTo(e, href)}
                className="text-[14px] font-medium transition-colors duration-150 relative group"
                style={{ color: '#333' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#CC2020')}
                onMouseLeave={e => (e.currentTarget.style.color = '#333')}
              >
                {t(key)}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] group-hover:w-full transition-all duration-200" style={{ background: '#CC2020' }} />
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a href="/admin" className="text-[13px] font-medium transition-colors" style={{ color: '#6B7280' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#CC2020')}
              onMouseLeave={e => (e.currentTarget.style.color = '#6B7280')}
            >Admin</a>
            <a href="#contact" onClick={e => scrollTo(e, '#contact')}
              className="px-5 py-2.5 rounded-lg text-[14px] font-semibold text-white transition-all duration-150 hover:opacity-90"
              style={{ background: '#CC2020', boxShadow: '0 3px 10px rgba(204,32,32,0.3)' }}
            >{t('nav.cta')}</a>
          </div>

          <button className="md:hidden p-2 flex flex-col gap-[5px]" onClick={() => setOpen(!open)} aria-label="menu">
            <span className="block w-[22px] h-[2px] rounded transition-all duration-200" style={{ background: '#333', transform: open ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
            <span className="block w-[22px] h-[2px] rounded transition-all duration-200" style={{ background: '#333', opacity: open ? 0 : 1 }} />
            <span className="block w-[22px] h-[2px] rounded transition-all duration-200" style={{ background: '#333', transform: open ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
          </button>
        </div>

        {open && (
          <div className="md:hidden px-4 pb-4 border-t" style={{ borderColor: '#F3F4F6' }}>
            <div className="pt-3 flex flex-col gap-0">
              {NAV_KEYS.map(({ key, href }) => (
                <a key={key} href={href} onClick={e => scrollTo(e, href)}
                  className="block py-3 text-[15px] font-medium border-b last:border-0"
                  style={{ color: '#374151', borderColor: '#F3F4F6' }}
                >{t(key)}</a>
              ))}
            </div>
            <div className="flex gap-1.5 mt-3 mb-3">
              {LANGS.map(l => (
                <button key={l} onClick={() => setLang(l)}
                  className="px-3 py-1 rounded text-[12px] font-bold transition-all"
                  style={{ background: lang === l ? '#CC2020' : '#F3F4F6', color: lang === l ? '#fff' : '#333' }}
                >{l}</button>
              ))}
            </div>
            <a href="#contact" onClick={e => scrollTo(e, '#contact')}
              className="block text-center py-3 rounded-lg text-[14px] font-semibold text-white"
              style={{ background: '#CC2020' }}
            >{t('nav.cta')}</a>
          </div>
        )}
      </nav>
    </header>
  )
}
