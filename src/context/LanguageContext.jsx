import { useCallback, useEffect, useMemo, useState } from 'react'
import en from '../locales/en'
import km from '../locales/km'
import { LanguageContext } from './languageContextValue'

const STORAGE_KEY = 'portfolio-language'
const dictionaries = { en, km }

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'km') return saved
  } catch {
    // Ignore storage errors in restricted environments
  }
  return 'en'
}

function resolvePath(obj, path) {
  return path.split('.').reduce((acc, part) => {
    if (acc && Object.prototype.hasOwnProperty.call(acc, part)) {
      return acc[part]
    }
    return undefined
  }, obj)
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage)

  const setLanguage = useCallback((next) => {
    const normalized = next === 'km' ? 'km' : 'en'
    setLanguageState(normalized)
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized)
    } catch {
      // Ignore storage errors
    }
  }, [])

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next = prev === 'km' ? 'en' : 'km'
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Ignore storage errors
      }
      return next
    })
  }, [])

  useEffect(() => {
    const dict = dictionaries[language] || en
    document.documentElement.lang = language
    document.documentElement.setAttribute('data-lang', language)

    if (dict.meta?.title) {
      document.title = dict.meta.title
    }

    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc && dict.meta?.description) {
      metaDesc.setAttribute('content', dict.meta.description)
    }

    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle && dict.meta?.title) {
      ogTitle.setAttribute('content', dict.meta.title)
    }

    const ogDesc = document.querySelector('meta[property="og:description"]')
    if (ogDesc && dict.meta?.description) {
      ogDesc.setAttribute('content', dict.meta.description)
    }
  }, [language])

  const t = useCallback(
    (key, fallback) => {
      const activeDict = dictionaries[language] || en
      const value = resolvePath(activeDict, key)
      if (value !== undefined) return value
      const enValue = resolvePath(en, key)
      if (enValue !== undefined) return enValue
      return fallback !== undefined ? fallback : key
    },
    [language]
  )

  const dict = dictionaries[language] || en

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t,
      dict,
      isKhmer: language === 'km',
    }),
    [language, setLanguage, toggleLanguage, t, dict]
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export default LanguageProvider
