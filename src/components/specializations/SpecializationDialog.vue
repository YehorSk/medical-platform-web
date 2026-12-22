<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  // Specialization being edited, or null when adding a new one
  specialization: { type: Object, default: null },
  loading: { type: Boolean, default: false },
})

const emit = defineEmits(['save'])
const open = defineModel({ type: Boolean, required: true })

const { t } = useI18n()
const name = ref('')
const required = (v) => !!v?.trim() || t('validation.required')

watch(open, (isOpen) => {
  if (isOpen) name.value = props.specialization?.name ?? ''
})

async function submit(event) {
  const { valid } = await event
  if (valid) emit('save', { id: props.specialization?.id, name: name.value.trim() })
}
</script>

<template>
  <v-dialog v-model="open" max-width="480" :persistent="loading">
    <v-card :title="$t(specialization ? 'specializations.edit' : 'specializations.add')">
      <v-form validate-on="invalid-input lazy" @submit.prevent="submit">
        <v-card-text>
          <v-text-field
            v-model="name"
            :label="$t('specializations.name')"
            :rules="[required]"
            maxlength="255"
            autofocus
          />
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn variant="text" :disabled="loading" @click="open = false">
            {{ $t('common.cancel') }}
          </v-btn>
          <v-btn type="submit" variant="flat" color="primary" :loading="loading">
            {{ $t('common.save') }}
          </v-btn>
        </v-card-actions>
      </v-form>
    </v-card>
  </v-dialog>
</template>
