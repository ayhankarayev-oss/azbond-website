'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { loadAdminContent, type NewsItem } from '@/lib/adminContent'

function fmtDate(d: string) {
  try {
    return new Date(d).toLocaleDateString('az-AZ', { year: 'numeric', month: 'long', day: 'numeric' })
  } catch { return d }
}

export default function NewsDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string

  const [item, setItem] = useState<NewsItem | null | undefined>(undefined)
  const [others, setOthers] = useState<NewsItem[]>([])

  useEffect(() => {
    const c = loadAdminContent()
    const found = c.news.find(n => n.id === id) ?? null
    setItem(found)
    setOthers(c.news.filter(n => n.id !== id).slice(0, 2))
  }, [id])

  if (item === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#F9F9F9' }}>
        <div className="text-center">
          <div className="w-10 h-10 rounded-full border-2 border-t-transparent animate-spin mx-auto mb-3" style={{ borderColor: '#CC2020', borderTopColor: 'transparent' }} />
          <p className="text-sm" style={{ color: '#9CA3AF' }}>Yüklənir...</p>
        </div>
      </div>
    )
  }

  if (item === null) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4" style={{ background: '#F9F9F9' }}>
        <div className="text-5xl">📭</div>
        <p className="text-lg font-semibold" style={{ color: '#1A1A1A' }}>Xəbər tapılmadı</p>
        <Link href="/#news"
          className="text-sm font-semibold px-4 py-2.5 rounded-lg text-white"
          style={{ background: '#CC2020', textDecoration: 'none' }}>
          ← Bütün Xəbərlər
        </Link>
      </div>
    )
  }

  return (
    <div style={{ background: '#F9F9F9', minHeight: '100vh' }}>
      {/* Sticky nav */}
      <nav style={{ background: '#fff', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="max-w-5xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between">
          <Link href="/" className="font-black text-xl" style={{ fontFamily: 'var(--font-montserrat)', textDecoration: 'none' }}>
            <span style={{ color: '#CC2020' }}>Az</span><span style={{ color: '#1A1A1A' }}>Bond</span>
          </Link>
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-lg transition-all duration-150"
            style={{ color: '#6B7280', background: '#F9F9F9', border: '1px solid #E5E7EB' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#CC2020'; e.currentTarget.style.borderColor = '#CC2020' }}
            onMouseLeave={e => { e.currentTarget.style.color = '#6B7280'; e.currentTarget.style.borderColor = '#E5E7EB' }}
          >← Geri</button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10">

          {/* Main article */}
          <article>
            {/* Tag + date */}
            <div className="flex items-center gap-3 mb-4">
              {item.tag && (
                <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: '#CC2020' }}>
                  {item.tag}
                </span>
              )}
              <span className="text-sm" style={{ color: '#9CA3AF' }}>{fmtDate(item.date)}</span>
            </div>

            {/* Title */}
            <h1 className="font-extrabold leading-[1.2] mb-6"
              style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)', fontSize: 'clamp(24px,3.5vw,42px)' }}>
              {item.title}
            </h1>

            {/* Cover image */}
            {item.imageUrl && (
              <div className="rounded-2xl overflow-hidden mb-8" style={{ maxHeight: '440px' }}>
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
              </div>
            )}

            {/* Red top line + excerpt */}
            <div className="mb-6 pl-4" style={{ borderLeft: '4px solid #CC2020' }}>
              <p className="text-base leading-[1.75] font-medium" style={{ color: '#374151' }}>
                {item.excerpt}
              </p>
            </div>

            {/* Full content */}
            <div className="space-y-4">
              {item.content.split('\n').map((para, idx) =>
                para.trim()
                  ? <p key={idx} className="text-[15px] leading-[1.85]" style={{ color: '#4B5563' }}>{para}</p>
                  : <div key={idx} className="h-2" />
              )}
            </div>

            {/* Back button */}
            <div className="mt-12 pt-8" style={{ borderTop: '1px solid #E5E7EB' }}>
              <Link href="/#news"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: '#CC2020', textDecoration: 'none', boxShadow: '0 4px 12px rgba(204,32,32,0.3)' }}
                onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.background = '#A81A1A')}
                onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.background = '#CC2020')}
              >← Bütün Xəbərlər</Link>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-20">
              {/* Share */}
              <div className="rounded-xl p-5 mb-5" style={{ background: '#fff', border: '1px solid #E5E7EB' }}>
                <h3 className="text-sm font-bold mb-3" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>Paylaş</h3>
                <div className="flex gap-2">
                  {[
                    { label: 'WhatsApp', bg: '#25D366', href: `https://wa.me/?text=${encodeURIComponent(item.title + ' - ' + (typeof window !== 'undefined' ? window.location.href : ''))}` },
                    { label: 'Facebook', bg: '#1877F2', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}` },
                  ].map(s => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                      className="flex-1 text-center py-2 rounded-lg text-xs font-semibold text-white"
                      style={{ background: s.bg, textDecoration: 'none' }}>
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Other news */}
              {others.length > 0 && (
                <div className="rounded-xl p-5" style={{ background: '#fff', border: '1px solid #E5E7EB' }}>
                  <h3 className="text-sm font-bold mb-4" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>
                    Digər Xəbərlər
                  </h3>
                  <div className="space-y-4">
                    {others.map(o => (
                      <Link key={o.id} href={`/news/${o.id}`}
                        className="block group" style={{ textDecoration: 'none' }}>
                        {o.imageUrl && (
                          <div className="rounded-lg overflow-hidden mb-2" style={{ height: '80px' }}>
                            <img src={o.imageUrl} alt={o.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                          </div>
                        )}
                        <p className="text-[12px] mb-0.5" style={{ color: '#9CA3AF' }}>{fmtDate(o.date)}</p>
                        <p className="text-sm font-semibold leading-[1.3] transition-colors duration-150 group-hover:text-red-600"
                          style={{ color: '#1A1A1A' }}>
                          {o.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact CTA */}
              <div className="rounded-xl p-5 mt-5" style={{ background: 'linear-gradient(135deg,#1A1A1A,#2C0A0A,#CC2020)' }}>
                <p className="text-sm font-bold text-white mb-1" style={{ fontFamily: 'var(--font-montserrat)' }}>Sualınız var?</p>
                <p className="text-xs mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>Komandamız 2 saat ərzində cavab verir.</p>
                <Link href="/#contact"
                  className="block text-center py-2.5 rounded-lg text-xs font-bold text-white transition-all duration-150"
                  style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)', textDecoration: 'none' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.25)')}
                  onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.15)')}
                >Bizimlə Əlaqə →</Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
