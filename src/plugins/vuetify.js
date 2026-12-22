import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import './vuetify.css'

import { createVuetify } from 'vuetify'
import { createVueI18nAdapter } from 'vuetify/locale/adapters/vue-i18n'
import { useI18n } from 'vue-i18n'

import i18n from './i18n'

export default createVuetify({
  locale: { adapter: createVueI18nAdapter({ i18n, useI18n }) },
  display: { mobileBreakpoint: 'md' },
  theme: {
    defaultTheme: 'light',
    themes: {
      // Same light palette as the mobile app (com.yehorsk.theme)
      light: {
        colors: {
          background: '#FAF8FF',
          'on-background': '#191B23',
          surface: '#FFFFFF', // surfaceContainerLowest
          'on-surface': '#191B23',
          primary: '#0042C7',
          'on-primary': '#FFFFFF',
          secondary: '#4C5B95',
          'on-secondary': '#FFFFFF',
          error: '#BA1A1A',
          'on-error': '#FFFFFF',
          info: '#2B5CE6', // primaryContainer
          'on-info': '#FFFFFF',
          success: '#4CAF50', // statusConfirmed
          'on-success': '#191B23',
          warning: '#FFA500', // statusPending
          'on-warning': '#191B23',
        },
        variables: {
          'border-color': '#C3C5D7', // outlineVariant
          'border-opacity': 1,
        },
      },
    },
  },
  defaults: {
    VCard: { rounded: 'lg', flat: true, border: true },
    VBtn: { rounded: 'lg' },
    VDivider: { color: '#C3C5D7' }, // outlineVariant
    VTextField: { variant: 'outlined', density: 'comfortable', color: 'primary' },
    VSelect: { variant: 'outlined', density: 'comfortable', color: 'primary' },
  },
})
