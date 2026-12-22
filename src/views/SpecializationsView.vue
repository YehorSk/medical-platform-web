<script setup>
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import PageHeader from '@/components/common/PageHeader.vue'
import SearchField from '@/components/common/SearchField.vue'
import SpecializationDialog from '@/components/specializations/SpecializationDialog.vue'
import { useFeedbackStore } from '@/stores/feedback'
import { matchesSearch } from '@/stores/helpers'
import { useSpecializationsStore } from '@/stores/specializations'

const { t } = useI18n()
const store = useSpecializationsStore()
const feedback = useFeedbackStore()

const search = ref('')
const selected = ref(null)
const formOpen = ref(false)
const deleteOpen = ref(false)

const headers = computed(() => [
  { title: t('specializations.name'), key: 'name' },
  { title: t('common.actions'), key: 'actions', sortable: false, align: 'end' },
])
const items = computed(() => store.list.filter((s) => matchesSearch(search.value, s.name)))

function openForm(specialization = null) {
  selected.value = specialization
  formOpen.value = true
}

function openDelete(specialization) {
  selected.value = specialization
  deleteOpen.value = true
}

async function save(specialization) {
  if (await store.save(specialization)) formOpen.value = false
}

async function remove() {
  if (await store.remove(selected.value.id)) deleteOpen.value = false
}

onMounted(store.fetchAll)
</script>

<template>
  <PageHeader :title="$t('menu.specializations')" :subtitle="$t('specializations.subtitle')">
    <template #actions>
      <v-btn color="primary" variant="flat" prepend-icon="mdi-plus" @click="openForm()">
        {{ $t('specializations.add') }}
      </v-btn>
    </template>
  </PageHeader>

  <v-card>
    <div class="pa-4">
      <SearchField v-model="search" :label="$t('specializations.search')" />
    </div>
    <v-divider />
    <v-data-table
      :headers="headers"
      :items="items"
      :loading="feedback.isLoading('specializations.fetch')"
      :sort-by="[{ key: 'name', order: 'asc' }]"
    >
      <template #[`item.actions`]="{ item }">
        <v-btn
          icon="mdi-pencil-outline"
          variant="text"
          size="small"
          :aria-label="`${$t('common.edit')}: ${item.name}`"
          @click="openForm(item)"
        />
        <v-btn
          icon="mdi-delete-outline"
          variant="text"
          size="small"
          color="error"
          :aria-label="`${$t('common.delete')}: ${item.name}`"
          @click="openDelete(item)"
        />
      </template>
    </v-data-table>
  </v-card>

  <SpecializationDialog
    v-model="formOpen"
    :specialization="selected"
    :loading="feedback.isLoading('specializations.save')"
    @save="save"
  />
  <ConfirmDialog
    v-model="deleteOpen"
    :title="$t('specializations.deleteTitle')"
    :text="$t('specializations.deleteText', { name: selected?.name })"
    :confirm-text="$t('common.delete')"
    :loading="feedback.isLoading('specializations.remove')"
    color="error"
    @confirm="remove"
  />
</template>
