<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import StatusChip from '@/components/common/StatusChip.vue'
import { DOCTOR_STATUS, doctorStatusKey } from '@/constants/doctorStatus'
import { fullName } from '@/stores/helpers'

const props = defineProps({
  doctor: { type: Object, default: null },
})

defineEmits(['change-approval'])
const open = defineModel({ type: Boolean, required: true })

const { t, locale } = useI18n()

const rows = computed(() => {
  const { user, workplace, specialization, licenseNumber, createdAt } = props.doctor
  const clinic = workplace?.clinic
  return [
    { icon: 'mdi-card-account-details-outline', label: t('doctors.license'), value: licenseNumber },
    { icon: 'mdi-stethoscope', label: t('doctors.specialization'), value: specialization?.name },
    { icon: 'mdi-email-outline', label: t('doctors.email'), value: user.email },
    { icon: 'mdi-phone-outline', label: t('doctors.phone'), value: user.phone },
    {
      icon: 'mdi-hospital-building',
      label: t('doctors.workplace'),
      value: clinic && `${clinic.name}, ${clinic.city}`,
    },
    {
      icon: 'mdi-calendar-outline',
      label: t('doctors.registered'),
      value: new Date(createdAt).toLocaleDateString(locale.value),
    },
  ]
})
</script>

<template>
  <v-dialog v-model="open" max-width="520" scrollable>
    <v-card v-if="doctor">
      <v-card-title class="d-flex align-center justify-space-between pt-4">
        <span class="text-wrap">{{ fullName(doctor.user) }}</span>
        <v-btn icon="mdi-close" variant="text" :aria-label="$t('common.close')" @click="open = false" />
      </v-card-title>
      <v-card-text>
        <StatusChip :status="DOCTOR_STATUS[doctorStatusKey(doctor)]" />
        <v-list lines="two" class="mt-2">
          <v-list-item
            v-for="row in rows"
            :key="row.label"
            :prepend-icon="row.icon"
            :title="row.value || '–'"
            :subtitle="row.label"
            class="px-0"
          />
        </v-list>
      </v-card-text>
      <v-card-actions class="pa-4">
        <v-spacer />
        <v-btn
          variant="flat"
          :color="doctor.approved ? 'error' : 'primary'"
          @click="$emit('change-approval', doctor)"
        >
          {{ $t(doctor.approved ? 'doctors.revoke' : 'doctors.approve') }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
