<script setup>
import { ref } from 'vue'
import { useDisplay } from 'vuetify'

import AppSidebar from '@/components/layout/AppSidebar.vue'
import LanguageSwitcher from '@/components/layout/LanguageSwitcher.vue'

const { mobile } = useDisplay()
const drawer = ref(!mobile.value)
</script>

<template>
  <AppSidebar v-model="drawer" />

  <v-app-bar flat border="b">
    <v-app-bar-nav-icon :aria-label="$t('layout.toggleMenu')" @click="drawer = !drawer" />
    <v-spacer />
    <v-chip color="info" size="small" prepend-icon="mdi-flask-outline" class="mr-2">
      {{ $t('layout.demo') }}
    </v-chip>
    <LanguageSwitcher class="mr-2" />
  </v-app-bar>

  <v-main>
    <v-container class="admin-content pa-4 pa-sm-6">
      <RouterView />
    </v-container>
  </v-main>
</template>

<style scoped>
.admin-content {
  max-width: 1280px;
}
</style>
