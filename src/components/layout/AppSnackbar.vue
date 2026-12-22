<script setup>
import { useFeedbackStore } from '@/stores/feedback'

const feedback = useFeedbackStore()
</script>

<template>
  <v-snackbar
    v-model="feedback.visible"
    :color="feedback.type"
    :timeout="4000"
    location="top right"
  >
    <span v-if="feedback.message">{{ $t(feedback.message) }}</span>
    <template #actions>
      <v-btn
        icon="mdi-close"
        size="small"
        :aria-label="$t('common.close')"
        @click="feedback.visible = false"
      />
    </template>
  </v-snackbar>
</template>
