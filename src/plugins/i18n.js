import { createI18n } from 'vue-i18n'
import { en as vuetifyEn, sk as vuetifySk } from 'vuetify/locale'

import en from '@/locales/en.json'
import sk from '@/locales/sk.json'

export const LOCALES = [
  { code: 'sk', name: 'Slovenčina' },
  { code: 'en', name: 'English' },
]

const STORAGE_KEY = 'language'
const DEFAULT_LOCALE = 'sk'

function initialLocale() {
  const saved = localStorage.getItem(STORAGE_KEY)
  return LOCALES.some((l) => l.code === saved) ? saved : DEFAULT_LOCALE
}

const i18n = createI18n({
  legacy: false,
  locale: initialLocale(),
  fallbackLocale: DEFAULT_LOCALE,
  messages: {
    sk: { ...sk, $vuetify: vuetifySk },
    en: { ...en, $vuetify: vuetifyEn },
  },
})

document.documentElement.lang = i18n.global.locale.value

export function setLocale(code) {
  i18n.global.locale.value = code
  localStorage.setItem(STORAGE_KEY, code)
  document.documentElement.lang = code
}

export default i18n
