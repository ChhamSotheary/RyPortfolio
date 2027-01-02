import { useLanguage } from '../hooks/useLanguage'

export default function LanguageSwitcher({ className = '' }) {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t('nav.languageLabel', 'Language switcher')}
      className={`inline-flex shrink-0 items-center rounded-full border border-white/10 bg-[#0B1022]/85 p-1 backdrop-blur-md ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        aria-label="Switch to English"
        className={`min-h-8 rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B16] ${
          language === 'en'
            ? 'bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white shadow-sm shadow-indigo-500/30'
            : 'text-slate-300 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('km')}
        aria-pressed={language === 'km'}
        aria-label="ប្តូរទៅភាសាខ្មែរ"
        className={`min-h-8 rounded-full px-2.5 py-1 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B16] ${
          language === 'km'
            ? 'bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white shadow-sm shadow-indigo-500/30'
            : 'text-slate-300 hover:text-white'
        }`}
      >
        ខ្មែរ
      </button>
    </div>
  )
}
