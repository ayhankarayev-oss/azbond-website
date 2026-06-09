'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  loadAdminContent, saveAdminContent, defaultContent,
  type AdminContent,
} from '@/lib/adminContent'

const PASS = 'azbond2025'
type Tab = 'general' | 'email' | 'slides' | 'partners' | 'news' | 'video'

// Compress any image via Canvas → JPEG ≤ 1280px wide, quality 0.82
function pickImage(onDone: (dataUrl: string) => void) {
  const el = document.createElement('input')
  el.type = 'file'
  el.accept = 'image/*'
  el.onchange = () => {
    const file = el.files?.[0]
    if (!file) return
    const objectUrl = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      let { width, height } = img
      const MAX = 1280
      if (width > MAX) { height = Math.round(height * MAX / width); width = MAX }
      if (height > MAX) { width = Math.round(width * MAX / height); height = MAX }
      const canvas = document.createElement('canvas')
      canvas.width = width; canvas.height = height
      canvas.getContext('2d')!.drawImage(img, 0, 0, width, height)
      URL.revokeObjectURL(objectUrl)
      onDone(canvas.toDataURL('image/jpeg', 0.82))
    }
    img.onerror = () => alert('Şəkil yüklənə bilmədi.')
    img.src = objectUrl
  }
  el.click()
}

function moveItem<T>(arr: T[], from: number, dir: -1 | 1): T[] {
  const to = from + dir
  if (to < 0 || to >= arr.length) return arr
  const next = [...arr];
  [next[from], next[to]] = [next[to], next[from]]
  return next
}

function ImageField({ label, value, onChange }: {
  label: string; value: string; onChange: (v: string) => void
}) {
  const IS = { background: '#F9F9F9', border: '1.5px solid #E5E7EB', color: '#333' }
  return (
    <div>
      <label className="block text-xs font-semibold mb-1.5" style={{ color: '#374151' }}>{label}</label>
      <div className="flex gap-2">
        <input type="text" value={value} placeholder="https://..."
          className="flex-1 px-3 py-2.5 rounded-lg text-sm outline-none transition-all duration-150"
          style={IS}
          onChange={e => onChange(e.target.value)}
          onFocus={e => (e.currentTarget.style.borderColor = '#CC2020')}
          onBlur={e => (e.currentTarget.style.borderColor = '#E5E7EB')}
        />
        <button type="button" onClick={() => pickImage(onChange)}
          className="px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-1 transition-all"
          style={{ background: '#FDECEA', color: '#CC2020', border: '1.5px solid #FCA5A5' }}
          onMouseEnter={e => (e.currentTarget.style.background = '#FCA5A5')}
          onMouseLeave={e => (e.currentTarget.style.background = '#FDECEA')}
          title="Cihazdan şəkil yüklə (istənilən ölçü)"
        >📤 Yüklə</button>
      </div>
      {value && (
        <div className="mt-2 flex items-center gap-2">
          <img src={value} alt="preview" className="h-14 w-20 rounded-lg object-cover"
            style={{ border: '1px solid #E5E7EB' }}
            onError={e => (e.currentTarget.style.display = 'none')} />
          <button type="button" onClick={() => onChange('')}
            className="text-xs px-2 py-1 rounded" style={{ color: '#9CA3AF', background: '#F3F4F6' }}>
            Sil
          </button>
        </div>
      )}
    </div>
  )
}

function ReorderBtns({ i, total, onMove }: { i: number; total: number; onMove: (dir: -1 | 1) => void }) {
  return (
    <div className="flex gap-1">
      <button type="button" onClick={() => onMove(-1)} disabled={i === 0}
        className="w-6 h-6 rounded flex items-center justify-center text-xs transition-all"
        style={{ background: i === 0 ? '#F3F4F6' : '#E5E7EB', color: i === 0 ? '#D1D5DB' : '#374151', cursor: i === 0 ? 'not-allowed' : 'pointer' }}
        title="Yuxarı">↑</button>
      <button type="button" onClick={() => onMove(1)} disabled={i === total - 1}
        className="w-6 h-6 rounded flex items-center justify-center text-xs transition-all"
        style={{ background: i === total - 1 ? '#F3F4F6' : '#E5E7EB', color: i === total - 1 ? '#D1D5DB' : '#374151', cursor: i === total - 1 ? 'not-allowed' : 'pointer' }}
        title="Aşağı">↓</button>
    </div>
  )
}

export default function AdminPage() {
  const [auth, setAuth] = useState(false)
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')
  const [tab, setTab] = useState<Tab>('general')
  const [content, setContent] = useState<AdminContent>(defaultContent)
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [expandedNews, setExpandedNews] = useState<Set<number>>(new Set())

  useEffect(() => { setContent(loadAdminContent()) }, [])

  function login() {
    if (pw === PASS) { setAuth(true); setError('') }
    else setError('Şifrə yanlışdır.')
  }

  function save() {
    setSaveError('')
    try {
      saveAdminContent(content)
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch {
      setSaveError('Saxlama xətası: yaddaş dolu ola bilər. Şəkilləri azaldın.')
    }
  }

  function reset() {
    if (window.confirm('Bütün məlumatları defolt vəziyyətə sıfırlamaq istəyirsiniz?')) {
      setContent(defaultContent); saveAdminContent(defaultContent)
    }
  }

  function toggleNews(i: number) {
    setExpandedNews(prev => { const s = new Set(prev); s.has(i) ? s.delete(i) : s.add(i); return s })
  }

  const INPUT = 'w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all duration-150'
  const IS = { background: '#F9F9F9', border: '1.5px solid #E5E7EB', color: '#333' }
  const LBL = 'block text-xs font-semibold mb-1.5'
  const LS = { color: '#374151' }
  const fo = (e: { currentTarget: HTMLElement }) => ((e.currentTarget as HTMLInputElement).style.borderColor = '#CC2020')
  const bl = (e: { currentTarget: HTMLElement }) => ((e.currentTarget as HTMLInputElement).style.borderColor = '#E5E7EB')

  if (!auth) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#F9F9F9' }}>
      <div className="w-full max-w-sm p-8 rounded-2xl" style={{ background: '#fff', border: '1px solid #E5E7EB', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}>
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl" style={{ background: '#FDECEA' }}>🔐</div>
          <h1 className="font-bold text-xl" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>Admin Paneli</h1>
          <p className="text-sm mt-1" style={{ color: '#9CA3AF' }}>AzBond CMS</p>
        </div>
        <input type="password" value={pw} onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === 'Enter' && login()}
          placeholder="Şifrə" className="w-full px-4 py-3 rounded-xl text-sm outline-none mb-3"
          style={{ background: '#F9F9F9', border: '1.5px solid #E5E7EB', color: '#333' }}
          onFocus={fo as never} onBlur={bl as never} />
        {error && <p className="text-xs mb-3 font-medium" style={{ color: '#CC2020' }}>{error}</p>}
        <button onClick={login} className="w-full py-3.5 rounded-xl text-sm font-semibold text-white"
          style={{ background: '#CC2020', boxShadow: '0 4px 14px rgba(204,32,32,0.25)' }}
          onMouseEnter={e => (e.currentTarget.style.background = '#A81A1A')}
          onMouseLeave={e => (e.currentTarget.style.background = '#CC2020')}>
          Daxil Ol
        </button>
        <div className="mt-5 text-center">
          <Link href="/" className="text-xs" style={{ color: '#9CA3AF' }}>← Sayta qayıt</Link>
        </div>
      </div>
    </div>
  )

  const TABS: { id: Tab; label: string; icon: string }[] = [
    { id: 'general',  label: 'Ümumi',         icon: '⚙️' },
    { id: 'email',    label: 'Email / Forma',  icon: '✉️' },
    { id: 'slides',   label: 'Hero Slaydları', icon: '🖼️' },
    { id: 'partners', label: 'Tərəfdaşlar',   icon: '🤝' },
    { id: 'news',     label: 'Xəbərlər',      icon: '📰' },
    { id: 'video',    label: 'Video',          icon: '▶️' },
  ]

  return (
    <div style={{ background: '#F4F6F9', minHeight: '100vh' }}>
      {/* Sticky header */}
      <div style={{ background: '#1A1A1A', position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="max-w-6xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span>🏭</span>
            <span className="font-bold text-white text-sm" style={{ fontFamily: 'var(--font-montserrat)' }}>
              <span style={{ color: '#CC2020' }}>Az</span>Bond Admin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" className="text-xs px-3 py-1.5 rounded-lg text-white" style={{ background: 'rgba(255,255,255,0.1)' }}>
              ← Sayta Qayıt
            </Link>
            <button onClick={() => { setAuth(false); setPw('') }} className="text-xs px-3 py-1.5 rounded-lg" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Çıxış
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all"
              style={{
                background: tab === t.id ? '#CC2020' : '#fff',
                color: tab === t.id ? '#fff' : '#374151',
                border: tab === t.id ? '1.5px solid #CC2020' : '1.5px solid #E5E7EB',
                boxShadow: tab === t.id ? '0 2px 8px rgba(204,32,32,0.25)' : 'none',
              }}>{t.icon} {t.label}</button>
          ))}
        </div>

        {/* Panel */}
        <div className="rounded-2xl p-6 md:p-8" style={{ background: '#fff', border: '1px solid #E5E7EB', boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}>

          {/* ── GENERAL ── */}
          {tab === 'general' && (
            <div>
              <h2 className="font-bold text-lg mb-6" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>Ümumi Məlumatlar</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {([
                  { k: 'phone',    label: '📞 Telefon',  ph: '*1155' },
                  { k: 'whatsapp', label: '💬 WhatsApp (rəqəmlərlə)', ph: '+994501234567' },
                  { k: 'email',    label: '✉️ E-poçt (müraciətlər buraya çatır)', ph: 'info@azbond.az' },
                  { k: 'address',  label: '📍 Ünvan',    ph: 'Bakı-Şamaxı magistralı, 12 km' },
                ] as { k: keyof AdminContent; label: string; ph: string }[]).map(f => (
                  <div key={f.k}>
                    <label className={LBL} style={LS}>{f.label}</label>
                    <input type="text" value={content[f.k] as string} placeholder={f.ph}
                      className={INPUT} style={IS}
                      onChange={e => setContent({ ...content, [f.k]: e.target.value })}
                      onFocus={fo as never} onBlur={bl as never} />
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-xl" style={{ background: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                <p className="text-xs font-semibold mb-1" style={{ color: '#15803D' }}>💡 WhatsApp rəqəmi haqqında</p>
                <p className="text-xs" style={{ color: '#166534' }}>
                  Ölkə kodu ilə rəqəmləri daxil edin, məs: <strong>+994501234567</strong>. Ziyarətçilər forma doldurandan sonra WhatsApp vasitəsilə sizinlə əlaqə saxlaya bilər.
                </p>
              </div>
            </div>
          )}

          {/* ── EMAIL / FORMA ── */}
          {tab === 'email' && (
            <div>
              <h2 className="font-bold text-lg mb-2" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>Email Konfiqurasiyas</h2>
              <p className="text-sm mb-6" style={{ color: '#6B7280' }}>
                Saytdakı əlaqə forması doldurulduqda müraciəti email vasitəsilə almaq üçün aşağıdakı addımları izləyin.
              </p>

              {/* Setup guide */}
              <div className="rounded-xl p-5 mb-6" style={{ background: '#FFFBEB', border: '1px solid #FDE68A' }}>
                <p className="text-xs font-bold mb-3" style={{ color: '#92400E' }}>📋 Quraşdırma Addımları (Pulsuz — aylıq 200 email)</p>
                <ol className="space-y-2">
                  {[
                    <>Go to <a href="https://www.emailjs.com" target="_blank" rel="noopener noreferrer" style={{ color: '#CC2020' }}>emailjs.com</a> → pulsuz hesab yaradın</>,
                    <>Dashboard → <strong>Email Services</strong> → <strong>Add New Service</strong> → Gmail/Outlook seçin → qoşun</>,
                    <>Dashboard → <strong>Email Templates</strong> → <strong>Create New Template</strong><br />
                    <span className="font-mono text-[10px]" style={{ color: '#78350F' }}>To: {'{{to_email}}'} · Subject: Saytdan Müraciət · Body: Ad: {'{{from_name}}'}, Email: {'{{from_email}}'}, Telefon: {'{{phone}}'}, Xidmət: {'{{service}}'}, Mesaj: {'{{message}}'}</span></>,
                    <>Dashboard → <strong>Account → API Keys</strong> → Public Key kopyalayın</>,
                    <>Aşağıdakı sahələri doldurun və yadda saxlayın</>,
                  ].map((step, i) => (
                    <li key={i} className="flex gap-2.5 text-xs" style={{ color: '#92400E' }}>
                      <span className="w-5 h-5 rounded-full flex items-center justify-center font-bold flex-shrink-0 text-white text-[10px]" style={{ background: '#F59E0B' }}>{i + 1}</span>
                      <span className="leading-[1.6]">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {([
                  { k: 'emailjsServiceId',   label: 'Service ID',   ph: 'service_xxxxxxx' },
                  { k: 'emailjsTemplateId',  label: 'Template ID',  ph: 'template_xxxxxxx' },
                  { k: 'emailjsPublicKey',   label: 'Public Key',   ph: 'xxxxxxxxxxxxxxxxxxxx' },
                ] as { k: keyof AdminContent; label: string; ph: string }[]).map(f => (
                  <div key={f.k}>
                    <label className={LBL} style={LS}>{f.label}</label>
                    <input type="text" value={content[f.k] as string} placeholder={f.ph}
                      className={INPUT} style={IS}
                      onChange={e => setContent({ ...content, [f.k]: e.target.value })}
                      onFocus={fo as never} onBlur={bl as never} />
                  </div>
                ))}
              </div>

              {content.emailjsServiceId && content.emailjsTemplateId && content.emailjsPublicKey ? (
                <div className="p-4 rounded-xl" style={{ background: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                  <p className="text-xs font-semibold" style={{ color: '#15803D' }}>✅ Email konfiqurasiyas tamamdır. Forma göndərildikdə <strong>{content.email}</strong> ünvanına email çatacaq.</p>
                </div>
              ) : (
                <div className="p-4 rounded-xl" style={{ background: '#FEF2F2', border: '1px solid #FECACA' }}>
                  <p className="text-xs font-semibold" style={{ color: '#991B1B' }}>⚠️ EmailJS məlumatları daxil edilməyib. Forma göndərildikdə ziyarətçiyə WhatsApp və mailto keçidi göstəriləcək.</p>
                </div>
              )}
            </div>
          )}

          {/* ── SLIDES ── */}
          {tab === 'slides' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-bold text-lg" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>Hero Slaydları</h2>
                <button onClick={() => setContent({ ...content, heroSlides: [...content.heroSlides, { id: String(Date.now()), imageUrl: '', title: '', subtitle: '' }] })}
                  className="text-sm px-4 py-2 rounded-lg font-semibold text-white" style={{ background: '#CC2020' }}>
                  + Əlavə Et
                </button>
              </div>
              <p className="text-xs mb-5" style={{ color: '#9CA3AF' }}>İstənilən ölçüdə şəkil yüklə — avtomatik sıxılacaq. ↑↓ ilə sıralamanı dəyiş.</p>
              <div className="space-y-4">
                {content.heroSlides.map((slide, i) => (
                  <div key={slide.id} className="p-5 rounded-xl" style={{ background: '#F9F9F9', border: '1px solid #E5E7EB' }}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <ReorderBtns i={i} total={content.heroSlides.length}
                          onMove={dir => setContent({ ...content, heroSlides: moveItem(content.heroSlides, i, dir) })} />
                        <span className="text-xs font-bold" style={{ color: '#6B7280' }}>Slayd {i + 1}</span>
                      </div>
                      <button onClick={() => setContent({ ...content, heroSlides: content.heroSlides.filter((_, j) => j !== i) })}
                        className="text-xs px-2 py-1 rounded font-semibold" style={{ color: '#CC2020', background: '#FDECEA' }}>Sil</button>
                    </div>
                    <div className="space-y-3">
                      <ImageField label="Şəkil" value={slide.imageUrl}
                        onChange={v => { const s = [...content.heroSlides]; s[i] = { ...s[i], imageUrl: v }; setContent({ ...content, heroSlides: s }) }} />
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className={LBL} style={LS}>Başlıq</label>
                          <input type="text" value={slide.title} placeholder="Başlıq..." className={INPUT} style={IS}
                            onChange={e => { const s = [...content.heroSlides]; s[i] = { ...s[i], title: e.target.value }; setContent({ ...content, heroSlides: s }) }}
                            onFocus={fo as never} onBlur={bl as never} />
                        </div>
                        <div>
                          <label className={LBL} style={LS}>Alt başlıq</label>
                          <input type="text" value={slide.subtitle} placeholder="Alt başlıq..." className={INPUT} style={IS}
                            onChange={e => { const s = [...content.heroSlides]; s[i] = { ...s[i], subtitle: e.target.value }; setContent({ ...content, heroSlides: s }) }}
                            onFocus={fo as never} onBlur={bl as never} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── PARTNERS ── */}
          {tab === 'partners' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-bold text-lg" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>Tərəfdaşlar</h2>
                <button onClick={() => setContent({ ...content, partners: [...content.partners, { id: String(Date.now()), name: '', logoUrl: '', website: '#' }] })}
                  className="text-sm px-4 py-2 rounded-lg font-semibold text-white" style={{ background: '#CC2020' }}>
                  + Əlavə Et
                </button>
              </div>
              <p className="text-xs mb-5" style={{ color: '#9CA3AF' }}>↑↓ ilə sıralamanı dəyişə bilərsiniz.</p>
              <div className="space-y-3">
                {content.partners.map((p, i) => (
                  <div key={p.id} className="p-4 rounded-xl" style={{ background: '#F9F9F9', border: '1px solid #E5E7EB' }}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <ReorderBtns i={i} total={content.partners.length}
                          onMove={dir => setContent({ ...content, partners: moveItem(content.partners, i, dir) })} />
                        <span className="text-xs font-bold" style={{ color: '#6B7280' }}>{p.name || `Tərəfdaş ${i + 1}`}</span>
                      </div>
                      <button onClick={() => setContent({ ...content, partners: content.partners.filter((_, j) => j !== i) })}
                        className="text-xs px-2 py-1 rounded font-semibold" style={{ color: '#CC2020', background: '#FDECEA' }}>Sil</button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                      <div>
                        <label className={LBL} style={LS}>Şirkət adı</label>
                        <input type="text" value={p.name} placeholder="AZAL CARGO" className={INPUT} style={IS}
                          onChange={e => { const ps = [...content.partners]; ps[i] = { ...ps[i], name: e.target.value }; setContent({ ...content, partners: ps }) }}
                          onFocus={fo as never} onBlur={bl as never} />
                      </div>
                      <div>
                        <label className={LBL} style={LS}>Vebsayt</label>
                        <input type="text" value={p.website} placeholder="https://..." className={INPUT} style={IS}
                          onChange={e => { const ps = [...content.partners]; ps[i] = { ...ps[i], website: e.target.value }; setContent({ ...content, partners: ps }) }}
                          onFocus={fo as never} onBlur={bl as never} />
                      </div>
                    </div>
                    <ImageField label="Logo" value={p.logoUrl}
                      onChange={v => { const ps = [...content.partners]; ps[i] = { ...ps[i], logoUrl: v }; setContent({ ...content, partners: ps }) }} />
                  </div>
                ))}
                {content.partners.length === 0 && (
                  <p className="text-center py-8 text-sm" style={{ color: '#9CA3AF' }}>Hələ tərəfdaş yoxdur.</p>
                )}
              </div>
            </div>
          )}

          {/* ── NEWS ── */}
          {tab === 'news' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-bold text-lg" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>Xəbərlər</h2>
                <button onClick={() => {
                  const idx = content.news.length
                  setContent({ ...content, news: [...content.news, { id: String(Date.now()), title: '', date: new Date().toISOString().slice(0, 10), excerpt: '', content: '', imageUrl: '', tag: 'Xəbər' }] })
                  setExpandedNews(prev => new Set([...prev, idx]))
                }} className="text-sm px-4 py-2 rounded-lg font-semibold text-white" style={{ background: '#CC2020' }}>
                  + Xəbər Əlavə Et
                </button>
              </div>
              <p className="text-xs mb-5" style={{ color: '#9CA3AF' }}>
                Qısa xülasə kartda görünür. Tam mətn ayrı səhifədə açılır. ↑↓ ilə sıralayın.
              </p>
              <div className="space-y-3">
                {content.news.map((n, i) => {
                  const open = expandedNews.has(i)
                  return (
                    <div key={n.id} className="rounded-xl overflow-hidden" style={{ border: '1px solid #E5E7EB' }}>
                      {/* Header row */}
                      <div className="flex items-center justify-between px-4 py-3 cursor-pointer"
                        style={{ background: open ? '#FDECEA' : '#F9F9F9' }}
                        onClick={() => toggleNews(i)}>
                        <div className="flex items-center gap-2">
                          <ReorderBtns i={i} total={content.news.length}
                            onMove={dir => setContent({ ...content, news: moveItem(content.news, i, dir) })} />
                          <span className="text-sm">{open ? '▼' : '▶'}</span>
                          <div>
                            <span className="text-xs font-bold" style={{ color: '#6B7280' }}>Xəbər {i + 1}</span>
                            {n.title && <p className="text-sm font-semibold" style={{ color: '#1A1A1A' }}>{n.title}</p>}
                          </div>
                        </div>
                        <button onClick={e => { e.stopPropagation(); setContent({ ...content, news: content.news.filter((_, j) => j !== i) }) }}
                          className="text-xs px-2 py-1 rounded font-semibold" style={{ color: '#CC2020', background: '#FDECEA' }}>Sil</button>
                      </div>

                      {/* Expanded body */}
                      {open && (
                        <div className="p-5 space-y-4" style={{ background: '#fff', borderTop: '1px solid #E5E7EB' }}>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div className="md:col-span-2">
                              <label className={LBL} style={LS}>Başlıq *</label>
                              <input type="text" value={n.title} placeholder="Xəbər başlığı" className={INPUT} style={IS}
                                onChange={e => { const ns = [...content.news]; ns[i] = { ...ns[i], title: e.target.value }; setContent({ ...content, news: ns }) }}
                                onFocus={fo as never} onBlur={bl as never} />
                            </div>
                            <div>
                              <label className={LBL} style={LS}>Tarix</label>
                              <input type="date" value={n.date} className={INPUT} style={IS}
                                onChange={e => { const ns = [...content.news]; ns[i] = { ...ns[i], date: e.target.value }; setContent({ ...content, news: ns }) }}
                                onFocus={fo as never} onBlur={bl as never} />
                            </div>
                          </div>
                          <div style={{ maxWidth: '200px' }}>
                            <label className={LBL} style={LS}>Etiket</label>
                            <input type="text" value={n.tag ?? ''} placeholder="Xəbər, Elan..." className={INPUT} style={IS}
                              onChange={e => { const ns = [...content.news]; ns[i] = { ...ns[i], tag: e.target.value }; setContent({ ...content, news: ns }) }}
                              onFocus={fo as never} onBlur={bl as never} />
                          </div>
                          <div>
                            <label className={LBL} style={LS}>Qısa xülasə <span style={{ color: '#9CA3AF', fontWeight: 400 }}>(kartda görünür)</span></label>
                            <textarea value={n.excerpt} placeholder="1-2 cümlə..." rows={3} className={`${INPUT} resize-y`} style={IS}
                              onChange={e => { const ns = [...content.news]; ns[i] = { ...ns[i], excerpt: e.target.value }; setContent({ ...content, news: ns }) }}
                              onFocus={fo as never} onBlur={bl as never} />
                          </div>
                          <div>
                            <label className={LBL} style={LS}>Tam mətn <span style={{ color: '#9CA3AF', fontWeight: 400 }}>(xəbər səhifəsində açılır — Enter ilə paraqraf)</span></label>
                            <textarea value={n.content} placeholder={'Tam mətn...\n\nYeni sətir → yeni paraqraf.'} rows={12}
                              className={`${INPUT} resize-y font-mono`} style={{ ...IS, lineHeight: '1.7' }}
                              onChange={e => { const ns = [...content.news]; ns[i] = { ...ns[i], content: e.target.value }; setContent({ ...content, news: ns }) }}
                              onFocus={fo as never} onBlur={bl as never} />
                            <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>{n.content.length} simvol</p>
                          </div>
                          <ImageField label="Xəbər şəkli (isteğe bağlı — istənilən ölçü)" value={n.imageUrl ?? ''}
                            onChange={v => { const ns = [...content.news]; ns[i] = { ...ns[i], imageUrl: v }; setContent({ ...content, news: ns }) }} />
                          {n.id && (
                            <p className="text-xs" style={{ color: '#9CA3AF' }}>
                              Önizləmə: <a href={`/news/${n.id}`} target="_blank" rel="noopener noreferrer" style={{ color: '#CC2020' }}>/news/{n.id} ↗</a>
                              <span style={{ color: '#D1D5DB' }}> (saxladıqdan sonra)</span>
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
                {content.news.length === 0 && (
                  <p className="text-center py-8 text-sm" style={{ color: '#9CA3AF' }}>Hələ xəbər yoxdur.</p>
                )}
              </div>
            </div>
          )}

          {/* ── VIDEO ── */}
          {tab === 'video' && (
            <div>
              <h2 className="font-bold text-lg mb-6" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>YouTube Videosu</h2>
              <div style={{ maxWidth: '520px' }}>
                <label className={LBL} style={LS}>YouTube URL</label>
                <input type="text" value={content.youtubeUrl} placeholder="https://www.youtube.com/watch?v=..."
                  className={INPUT} style={IS}
                  onChange={e => setContent({ ...content, youtubeUrl: e.target.value })}
                  onFocus={fo as never} onBlur={bl as never} />
                <p className="text-xs mt-2" style={{ color: '#9CA3AF' }}>
                  Nümunə: https://www.youtube.com/watch?v=dQw4w9WgXcQ
                </p>
                {content.youtubeUrl && (() => {
                  const m = content.youtubeUrl.match(/(?:v=|youtu\.be\/)([^&?/]+)/)
                  return m ? (
                    <div className="mt-4 rounded-xl overflow-hidden" style={{ aspectRatio: '16/9', background: '#000' }}>
                      <img src={`https://img.youtube.com/vi/${m[1]}/maxresdefault.jpg`} alt="preview" className="w-full h-full object-cover" />
                    </div>
                  ) : <p className="text-xs mt-2" style={{ color: '#CC2020' }}>Düzgün YouTube URL daxil edin.</p>
                })()}
              </div>
            </div>
          )}
        </div>

        {/* Save / reset bar */}
        <div className="flex items-center justify-between mt-6">
          <button onClick={reset}
            className="text-sm px-4 py-2.5 rounded-lg font-semibold transition-all"
            style={{ color: '#6B7280', background: '#fff', border: '1px solid #E5E7EB' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = '#CC2020')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = '#E5E7EB')}>
            🔄 Defolt Sıfırla
          </button>
          <div className="flex items-center gap-3">
            {saveError && <p className="text-xs font-medium" style={{ color: '#CC2020' }}>{saveError}</p>}
            <button onClick={save}
              className="text-sm px-7 py-2.5 rounded-lg font-semibold text-white transition-all"
              style={{ background: saved ? '#16A34A' : '#CC2020', boxShadow: '0 4px 14px rgba(204,32,32,0.25)' }}>
              {saved ? '✅ Saxlanıldı!' : '💾 Yadda Saxla'}
            </button>
          </div>
        </div>
        <p className="text-xs text-center mt-4" style={{ color: '#D1D5DB' }}>
          Məlumatlar brauzer yaddaşında saxlanılır · Şəkillər avtomatik sıxılır
        </p>
      </div>
    </div>
  )
}
