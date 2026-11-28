import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../data/translations.js'

const STORAGE_KEY = 'j0smedina-lang'
const LanguageContext = createContext(null)

// Spanish is the default. A saved choice wins on later visits.
function readSavedLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'en' || saved === 'es' ? saved : 'es'
  } catch {
    return 'es'
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readSavedLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // storage can be blocked; the switch still works for this visit
    }
  }, [lang])

  const value = { lang, setLang, t: translations[lang] }
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}

// Picks the right language from a { es, en } field in the data files.
export function useLocalized() {
  const { lang } = useLanguage()
  return (field) => (field && typeof field === 'object' && lang in field ? field[lang] : field)
}
