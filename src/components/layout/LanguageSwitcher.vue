<script setup>
import { LOCALES, setLocale } from '@/plugins/i18n'
</script>

<template>
  <v-menu>
    <template #activator="{ props }">
      <v-btn
        v-bind="props"
        variant="text"
        prepend-icon="mdi-translate"
        :aria-label="$t('layout.changeLanguage')"
      >
        {{ $i18n.locale.toUpperCase() }}
      </v-btn>
    </template>
    <v-list>
      <v-list-item
        v-for="locale in LOCALES"
        :key="locale.code"
        :title="locale.name"
        :active="locale.code === $i18n.locale"
        color="primary"
        @click="setLocale(locale.code)"
      />
    </v-list>
  </v-menu>
</template>
