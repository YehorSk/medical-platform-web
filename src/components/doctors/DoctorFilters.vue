<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import SearchField from '@/components/common/SearchField.vue'
import { DOCTOR_STATUS } from '@/constants/doctorStatus'

const search = defineModel('search', { type: String, required: true })
const status = defineModel('status', { type: String, default: null })

const { t } = useI18n()
const statusItems = computed(() =>
  Object.entries(DOCTOR_STATUS).map(([value, { label }]) => ({ value, title: t(label) })),
)
</script>

<template>
  <v-row>
    <v-col cols="12" sm="8">
      <SearchField v-model="search" :label="$t('doctors.search')" />
    </v-col>
    <v-col cols="12" sm="4">
      <v-select
        v-model="status"
        :items="statusItems"
        :label="$t('doctors.statusLabel')"
        clearable
        hide-details
      />
    </v-col>
  </v-row>
</template>
