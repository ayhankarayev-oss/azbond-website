'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { translations, type Lang } from '@/lib/i18n'

type LangContextType = {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: string) => string
}

const LangContext = createContext<LangContextType>({
  lang: 'AZ',
  setLang: () => {},
  t: (k) => k,
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('AZ')

  useEffect(() => {
    const saved = localStorage.getItem('azbond_lang') as Lang | null
    if (saved && ['AZ', 'EN', 'RU', 'TR'].includes(saved)) setLangState(saved)
  }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('azbond_lang', l)
  }

  const t = (key: string): string =>
    translations[lang]?.[key] ?? translations['AZ']?.[key] ?? key

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
