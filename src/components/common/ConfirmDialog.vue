<script setup>
defineProps({
  title: { type: String, required: true },
  text: { type: String, required: true },
  confirmText: { type: String, required: true },
  color: { type: String, default: 'primary' },
  loading: { type: Boolean, default: false },
})

defineEmits(['confirm'])

const open = defineModel({ type: Boolean, required: true })
</script>

<template>
  <v-dialog v-model="open" max-width="440" :persistent="loading">
    <v-card :title="title">
      <v-card-text>{{ text }}</v-card-text>
      <v-card-actions class="pa-4">
        <v-spacer />
        <v-btn variant="text" :disabled="loading" @click="open = false">
          {{ $t('common.cancel') }}
        </v-btn>
        <v-btn variant="flat" :color="color" :loading="loading" @click="$emit('confirm')">
          {{ confirmText }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
