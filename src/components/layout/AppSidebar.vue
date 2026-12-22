<script setup>
import AppLogo from '@/components/layout/AppLogo.vue'
import { MENU_ITEMS } from '@/constants/menu'

const open = defineModel({ type: Boolean, required: true })
</script>

<template>
  <v-navigation-drawer v-model="open" width="264">
    <AppLogo class="pa-5" />
    <v-divider />

    <v-list nav color="primary" class="pa-3">
      <v-list-item
        v-for="item in MENU_ITEMS"
        :key="item.to"
        :to="{ name: item.to }"
        :prepend-icon="item.icon"
        :title="$t(item.label)"
        rounded="lg"
        exact
      />
    </v-list>

    <template #append>
      <v-divider />
      <v-list nav class="pa-3">
        <v-list-item
          :to="{ name: 'login' }"
          prepend-icon="mdi-logout"
          :title="$t('menu.logout')"
          rounded="lg"
        />
      </v-list>
    </template>
  </v-navigation-drawer>
</template>
