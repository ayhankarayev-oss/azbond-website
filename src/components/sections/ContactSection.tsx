'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { useLang } from '@/contexts/LanguageContext'
import { loadAdminContent } from '@/lib/adminContent'

type FormState = {
  name: string; company: string; email: string
  phone: string; service: string; message: string
}

const EMPTY: FormState = { name: '', company: '', email: '', phone: '', service: '', message: '' }

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLang()
  const [content, setContent] = useState(loadAdminContent())
  const [form, setForm] = useState<FormState>(EMPTY)
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => { setContent(loadAdminContent()) }, [])

  const set = (k: keyof FormState) => (e: { target: { value: string } }) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }))

  async function handleSubmit(e: { preventDefault: () => void }) {
    e.preventDefault()
    if (!form.name || !form.email) return
    setStatus('sending')
    setErrorMsg('')

    const { emailjsServiceId, emailjsTemplateId, emailjsPublicKey, email } = content

    if (emailjsServiceId && emailjsTemplateId && emailjsPublicKey) {
      try {
        await emailjs.send(
          emailjsServiceId,
          emailjsTemplateId,
          {
            to_email:   email,
            from_name:  form.name,
            from_email: form.email,
            phone:      form.phone || '—',
            company:    form.company || '—',
            service:    form.service || '—',
            message:    form.message || '—',
          },
          emailjsPublicKey,
        )
        setStatus('ok')
      } catch (err: unknown) {
        console.error(err)
        setStatus('error')
        setErrorMsg('Email göndərilmədi. Zəhmət olmasa WhatsApp ilə əlaqə saxlayın.')
      }
    } else {
      // No EmailJS: fall through to success screen showing WhatsApp/mailto links
      setStatus('ok')
    }
  }

  function buildWaText() {
    return encodeURIComponent(
      `Salam! AzBond saytından müraciət:\nAd: ${form.name}\nŞirkət: ${form.company || '—'}\nEmail: ${form.email}\nTelefon: ${form.phone || '—'}\nXidmət: ${form.service || '—'}\nMesaj: ${form.message || '—'}`
    )
  }

  const INPUT = 'w-full px-4 py-3 rounded-xl text-[14px] outline-none transition-all duration-150'
  const IS = { background: '#F9F9F9', border: '1.5px solid #E5E7EB', color: '#333' }
  const fo = (e: { currentTarget: HTMLElement }) => ((e.currentTarget as HTMLInputElement).style.borderColor = '#CC2020')
  const bl = (e: { currentTarget: HTMLElement }) => ((e.currentTarget as HTMLInputElement).style.borderColor = '#E5E7EB')

  return (
    <section id="contact" style={{ background: '#F9F9F9' }}>
      <div ref={ref} className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">

          {/* Left: contact info */}
          <motion.div initial={{ opacity: 0, x: -24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}>
            <p className="text-[12px] font-semibold tracking-[.14em] uppercase mb-2" style={{ color: '#CC2020' }}>{t('contact.label')}</p>
            <h2 className="font-extrabold text-[clamp(22px,3vw,36px)] leading-[1.2] mb-4" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>{t('contact.title')}</h2>
            <p className="text-[15px] leading-[1.7] mb-8" style={{ color: '#6B7280' }}>{t('contact.sub')}</p>

            <div className="space-y-4 mb-8">
              {[
                { icon: '📞', label: t('contact.phone'), val: content.phone, href: `tel:${content.phone}` },
                { icon: '✉️', label: t('contact.email'), val: content.email, href: `mailto:${content.email}` },
                { icon: '💬', label: 'WhatsApp', val: content.whatsapp, href: `https://wa.me/${content.whatsapp.replace(/\D/g, '')}`, wa: true },
                { icon: '📍', label: t('contact.address'), val: t('contact.address.val') },
                { icon: '🕐', label: t('contact.hours'), val: t('contact.hours.val') },
              ].map(c => (
                <div key={c.label + c.val} className="flex items-start gap-4">
                  <div className="w-[44px] h-[44px] rounded-xl flex items-center justify-center text-[20px] flex-shrink-0" style={{ background: '#FDECEA' }}>{c.icon}</div>
                  <div>
                    <p className="text-[12px] font-semibold mb-0.5" style={{ color: '#9CA3AF' }}>{c.label}</p>
                    {c.href ? (
                      <a href={c.href} target={c.wa ? '_blank' : undefined} rel="noopener noreferrer"
                        className="text-[14px] font-semibold transition-colors"
                        style={{ color: c.wa ? '#25D366' : '#1A1A1A', textDecoration: 'none' }}>
                        {c.val}
                      </a>
                    ) : (
                      <p className="text-[14px]" style={{ color: '#333' }}>{c.val}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="rounded-xl overflow-hidden" style={{ height: '180px', background: 'linear-gradient(135deg,#1A1A1A,#2C0A0A,#CC2020)', position: 'relative' }}>
              <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(90deg,rgba(255,255,255,0.05) 0,rgba(255,255,255,0.05) 1px,transparent 1px,transparent 40px),repeating-linear-gradient(0deg,rgba(255,255,255,0.05) 0,rgba(255,255,255,0.05) 1px,transparent 1px,transparent 40px)' }} />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <div className="w-[42px] h-[42px] rounded-full flex items-center justify-center text-[18px]" style={{ background: 'rgba(204,32,32,0.9)', boxShadow: '0 0 0 8px rgba(204,32,32,0.2)' }}>📍</div>
                <span className="text-[12px] font-semibold" style={{ color: 'rgba(255,255,255,0.8)' }}>Bakı, Azərbaycan</span>
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div initial={{ opacity: 0, x: 24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="rounded-2xl p-8" style={{ background: '#fff', border: '1px solid #E5E7EB', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>

              {/* ── SUCCESS ── */}
              {status === 'ok' && (
                <div className="text-center py-8">
                  <div className="text-[56px] mb-4">✅</div>
                  <h3 className="font-bold text-[20px] mb-2" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>{t('form.success.title')}</h3>
                  <p className="text-[14px] mb-8" style={{ color: '#6B7280' }}>{t('form.success.sub')}</p>

                  <div className="space-y-3">
                    {/* WhatsApp button */}
                    <a href={`https://wa.me/${content.whatsapp.replace(/\D/g, '')}?text=${buildWaText()}`}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5"
                      style={{ background: '#25D366', boxShadow: '0 4px 14px rgba(37,211,102,0.35)', textDecoration: 'none' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                      </svg>
                      WhatsApp ilə Göndər
                    </a>

                    {/* Email fallback (only shown when no EmailJS) */}
                    {!content.emailjsServiceId && (
                      <a href={`mailto:${content.email}?subject=${encodeURIComponent('AzBond saytından müraciət')}&body=${encodeURIComponent(`Ad: ${form.name}\nŞirkət: ${form.company}\nEmail: ${form.email}\nTelefon: ${form.phone}\nXidmət: ${form.service}\nMesaj: ${form.message}`)}`}
                        className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-[14px] font-semibold transition-all hover:-translate-y-0.5"
                        style={{ background: '#F9F9F9', color: '#374151', border: '1.5px solid #E5E7EB', textDecoration: 'none' }}>
                        ✉️ Email Müştərisi ilə Göndər
                      </a>
                    )}

                    <button onClick={() => { setStatus('idle'); setForm(EMPTY) }}
                      className="w-full py-2.5 text-[13px]" style={{ color: '#9CA3AF', background: 'none', border: 'none', cursor: 'pointer' }}>
                      Yeni müraciət →
                    </button>
                  </div>
                </div>
              )}

              {/* ── FORM ── */}
              {status !== 'ok' && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-bold text-[20px] mb-5" style={{ color: '#1A1A1A', fontFamily: 'var(--font-montserrat)' }}>{t('form.title')}</h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12px] font-semibold mb-1.5" style={{ color: '#374151' }}>{t('form.name')} *</label>
                      <input required type="text" value={form.name} placeholder={t('form.name')}
                        className={INPUT} style={IS} onChange={set('name')} onFocus={fo as never} onBlur={bl as never} />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold mb-1.5" style={{ color: '#374151' }}>{t('form.company')}</label>
                      <input type="text" value={form.company} placeholder={t('form.company')}
                        className={INPUT} style={IS} onChange={set('company')} onFocus={fo as never} onBlur={bl as never} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold mb-1.5" style={{ color: '#374151' }}>{t('form.email')} *</label>
                    <input required type="email" value={form.email} placeholder="email@sirket.az"
                      className={INPUT} style={IS} onChange={set('email')} onFocus={fo as never} onBlur={bl as never} />
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold mb-1.5" style={{ color: '#374151' }}>{t('form.phone')}</label>
                    <input type="tel" value={form.phone} placeholder="+994 XX XXX XX XX"
                      className={INPUT} style={IS} onChange={set('phone')} onFocus={fo as never} onBlur={bl as never} />
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold mb-1.5" style={{ color: '#374151' }}>{t('form.service')}</label>
                    <select value={form.service} className={`${INPUT} appearance-none`} style={IS}
                      onChange={set('service')} onFocus={fo as never} onBlur={bl as never}>
                      <option value="">{t('form.service.select')}</option>
                      {['svc.1.title', 'svc.2.title', 'svc.3.title', 'svc.4.title', 'svc.5.title', 'svc.6.title'].map(k => (
                        <option key={k}>{t(k)}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold mb-1.5" style={{ color: '#374151' }}>{t('form.message')}</label>
                    <textarea rows={3} value={form.message} placeholder={t('form.message')}
                      className={`${INPUT} resize-none`} style={IS}
                      onChange={set('message')} onFocus={fo as never} onBlur={bl as never} />
                  </div>

                  {status === 'error' && (
                    <p className="text-[12px] font-medium px-3 py-2 rounded-lg" style={{ color: '#991B1B', background: '#FEF2F2', border: '1px solid #FECACA' }}>
                      ⚠️ {errorMsg}
                    </p>
                  )}

                  <button type="submit" disabled={status === 'sending'}
                    className="w-full py-4 rounded-xl text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
                    style={{ background: '#CC2020', boxShadow: '0 4px 14px rgba(204,32,32,0.3)' }}
                    onMouseEnter={e => { if (status !== 'sending') e.currentTarget.style.background = '#A81A1A' }}
                    onMouseLeave={e => (e.currentTarget.style.background = '#CC2020')}
                  >
                    {status === 'sending' ? '⏳ Göndərilir...' : t('form.submit')}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
