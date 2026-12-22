<script setup>
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'

import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import PageHeader from '@/components/common/PageHeader.vue'
import StatusChip from '@/components/common/StatusChip.vue'
import DoctorDetailsDialog from '@/components/doctors/DoctorDetailsDialog.vue'
import DoctorFilters from '@/components/doctors/DoctorFilters.vue'
import { DOCTOR_STATUS, doctorStatusKey } from '@/constants/doctorStatus'
import { useDoctorsStore } from '@/stores/doctors'
import { useFeedbackStore } from '@/stores/feedback'
import { fullName, matchesSearch } from '@/stores/helpers'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const store = useDoctorsStore()
const feedback = useFeedbackStore()

// Search text stays out of the URL because it can contain a person's name
const search = ref('')
const status = computed({
  get: () => (route.query.status in DOCTOR_STATUS ? route.query.status : null),
  set: (value) => router.replace({ query: value ? { status: value } : {} }),
})

const selectedId = ref(null)
const selected = computed(() => store.list.find((d) => d.id === selectedId.value) ?? null)
const detailsOpen = ref(false)
const confirmOpen = ref(false)
// Kept separately so the dialog text doesn't flip while it closes
const approving = ref(true)

const headers = computed(() => [
  { title: t('doctors.name'), key: 'name', value: (d) => `${d.user.lastName} ${d.user.firstName}` },
  { title: t('doctors.specialization'), key: 'specialization.name' },
  { title: t('doctors.license'), key: 'licenseNumber' },
  { title: t('doctors.statusLabel'), key: 'approved' },
  { title: t('common.actions'), key: 'actions', sortable: false, align: 'end' },
])

const items = computed(() =>
  store.list.filter(
    (d) =>
      (!status.value || doctorStatusKey(d) === status.value) &&
      matchesSearch(search.value, fullName(d.user), d.user.email, d.licenseNumber),
  ),
)

function openDetails(doctor) {
  selectedId.value = doctor.id
  detailsOpen.value = true
}

function askApproval(doctor) {
  selectedId.value = doctor.id
  approving.value = !doctor.approved
  confirmOpen.value = true
}

async function changeApproval() {
  if (await store.setApproval(selectedId.value, approving.value)) {
    confirmOpen.value = false
    detailsOpen.value = false
  }
}

onMounted(store.fetchAll)
</script>

<template>
  <PageHeader :title="$t('menu.doctors')" :subtitle="$t('doctors.subtitle')" />

  <v-card>
    <div class="pa-4">
      <DoctorFilters v-model:search="search" v-model:status="status" />
    </div>
    <v-divider />
    <v-data-table
      :headers="headers"
      :items="items"
      :loading="feedback.isLoading('doctors.fetch')"
      :sort-by="[{ key: 'name', order: 'asc' }]"
      mobile-breakpoint="md"
    >
      <template #[`item.name`]="{ item }">
        <div class="py-2">
          <div class="font-weight-medium">{{ fullName(item.user) }}</div>
          <div class="text-body-small text-medium-emphasis">{{ item.user.email }}</div>
        </div>
      </template>
      <template #[`item.specialization.name`]="{ item }">
        {{ item.specialization?.name ?? '–' }}
      </template>
      <template #[`item.approved`]="{ item }">
        <StatusChip :status="DOCTOR_STATUS[doctorStatusKey(item)]" />
      </template>
      <template #[`item.actions`]="{ item }">
        <v-btn
          icon="mdi-eye-outline"
          variant="text"
          size="small"
          :aria-label="`${$t('doctors.details')}: ${fullName(item.user)}`"
          @click="openDetails(item)"
        />
        <v-btn
          :icon="item.approved ? 'mdi-account-cancel-outline' : 'mdi-account-check-outline'"
          :color="item.approved ? 'error' : 'primary'"
          variant="text"
          size="small"
          :aria-label="`${$t(item.approved ? 'doctors.revoke' : 'doctors.approve')}: ${fullName(item.user)}`"
          @click="askApproval(item)"
        />
      </template>
    </v-data-table>
  </v-card>

  <DoctorDetailsDialog v-model="detailsOpen" :doctor="selected" @change-approval="askApproval" />
  <ConfirmDialog
    v-model="confirmOpen"
    :title="$t(approving ? 'doctors.approveTitle' : 'doctors.revokeTitle')"
    :text="
      $t(approving ? 'doctors.approveText' : 'doctors.revokeText', {
        name: selected && fullName(selected.user),
      })
    "
    :confirm-text="$t(approving ? 'doctors.approve' : 'doctors.revoke')"
    :color="approving ? 'primary' : 'error'"
    :loading="feedback.isLoading(`doctors.approval.${selectedId}`)"
    @confirm="changeApproval"
  />
</template>
