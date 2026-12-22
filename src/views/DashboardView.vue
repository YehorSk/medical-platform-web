<script setup>
import { computed, onMounted } from 'vue'

import PageHeader from '@/components/common/PageHeader.vue'
import StatCard from '@/components/common/StatCard.vue'
import { useDoctorsStore } from '@/stores/doctors'
import { useFeedbackStore } from '@/stores/feedback'
import { fullName } from '@/stores/helpers'
import { useSpecializationsStore } from '@/stores/specializations'

const doctors = useDoctorsStore()
const specializations = useSpecializationsStore()
const feedback = useFeedbackStore()

const loadingDoctors = computed(() => feedback.isLoading('doctors.fetch'))

onMounted(() => {
  doctors.fetchAll()
  specializations.fetchAll()
})
</script>

<template>
  <PageHeader :title="$t('menu.dashboard')" :subtitle="$t('dashboard.subtitle')" />

  <v-row>
    <v-col cols="12" md="4">
      <StatCard
        :label="$t('dashboard.notApproved')"
        :value="doctors.notApproved.length"
        :loading="loadingDoctors"
        :to="{ name: 'doctors', query: { status: 'notApproved' } }"
        icon="mdi-account-clock-outline"
        color="warning"
      />
    </v-col>
    <v-col cols="12" md="4">
      <StatCard
        :label="$t('dashboard.approved')"
        :value="doctors.approvedCount"
        :loading="loadingDoctors"
        :to="{ name: 'doctors', query: { status: 'approved' } }"
        icon="mdi-account-check-outline"
        color="success"
      />
    </v-col>
    <v-col cols="12" md="4">
      <StatCard
        :label="$t('menu.specializations')"
        :value="specializations.list.length"
        :loading="feedback.isLoading('specializations.fetch')"
        :to="{ name: 'specializations' }"
        icon="mdi-stethoscope"
      />
    </v-col>
  </v-row>

  <v-card class="mt-6" :title="$t('dashboard.waiting')" :loading="loadingDoctors">
    <v-divider />
    <v-list v-if="doctors.notApproved.length" lines="two">
      <v-list-item
        v-for="doctor in doctors.notApproved"
        :key="doctor.id"
        :value="doctor.id"
        :title="fullName(doctor.user)"
        :subtitle="doctor.specialization?.name ?? $t('doctors.noSpecialization')"
        :to="{ name: 'doctors', query: { status: 'notApproved' } }"
        prepend-icon="mdi-doctor"
        append-icon="mdi-chevron-right"
      />
    </v-list>
    <v-card-text v-else-if="!loadingDoctors" class="text-medium-emphasis">
      {{ $t('dashboard.nothingWaiting') }}
    </v-card-text>
  </v-card>
</template>
