import { ref, computed } from 'vue'
import zhCN from './locales/zh-CN.js'
import zhTW from './locales/zh-TW.js'
import en from './locales/en.js'
import ja from './locales/ja.js'

const messages = { 'zh-CN': zhCN, 'zh-TW': zhTW, en, ja }

export const locales = [
  { code: 'zh-CN', label: '简体中文' },
  { code: 'zh-TW', label: '繁體中文' },
  { code: 'en', label: 'English' },
  { code: 'ja', label: '日本語' },
]

// 将浏览器语言映射到支持的语言代码，不支持则返回 null
function detectBrowserLocale() {
  if (typeof navigator === 'undefined') return null
  const lang = (navigator.language || '').toLowerCase()

  // 精确匹配
  if (messages[lang]) return lang

  // 简体中文
  if (['zh-cn', 'zh-hans', 'zh-sg', 'zh'].includes(lang)) return 'zh-CN'
  // 繁体中文
  if (['zh-tw', 'zh-hant', 'zh-hk', 'zh-mo'].includes(lang)) return 'zh-TW'
  // 日语
  if (lang.startsWith('ja')) return 'ja'
  // 英语
  if (lang.startsWith('en')) return 'en'

  return null
}

// 优先级：localStorage > 浏览器语言 > 英文兜底
const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('ledo-lang') : null
const detected = detectBrowserLocale()
const initialLocale = saved && messages[saved] ? saved : (detected || 'en')
const currentLocale = ref(initialLocale)

export function useI18n() {
  const t = (path) => {
    const keys = path.split('.')
    let result = messages[currentLocale.value]
    for (const key of keys) {
      if (result == null) return path
      result = result[key]
    }
    return result ?? path
  }

  const locale = computed(() => currentLocale.value)

  const setLocale = (code) => {
    if (messages[code]) {
      currentLocale.value = code
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('ledo-lang', code)
      }
    }
  }

  return { t, locale, setLocale, locales, currentLocale }
}
