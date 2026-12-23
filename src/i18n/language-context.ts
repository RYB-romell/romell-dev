import { createContext } from 'react'
import { translations, type Language } from './translations'

export type LanguageContextValue = {
  lang: Language
  setLang: (language: Language) => void
  toggleLang: () => void
  t: (typeof translations)[Language]
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
