import { useEffect, useState } from 'react'
import { LanguageContext } from './LanguageContext'

export function LanguageProvider({ children }) {
  const [selectedLanguage, setSelectedLanguage] = useState(() => {
    return localStorage.getItem('language') || 'EN'
  })

  useEffect(() => {
    localStorage.setItem('language', selectedLanguage)
    document.documentElement.setAttribute(
      'dir',
      selectedLanguage === 'AR' ? 'rtl' : 'ltr'
    )
  }, [selectedLanguage])

  return (
    <LanguageContext.Provider
      value={{ selectedLanguage, setSelectedLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  )
}