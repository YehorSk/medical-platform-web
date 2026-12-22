<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: Number, required: true },
  icon: { type: String, required: true },
  color: { type: String, default: 'primary' },
  to: { type: Object, required: true },
  loading: { type: Boolean, default: false },
})
</script>

<template>
  <v-card :to="to" class="pa-5">
    <div class="d-flex align-center ga-4">
      <v-avatar :color="color" variant="tonal" rounded="lg" size="52">
        <v-icon :icon="icon" size="28" />
      </v-avatar>
      <div>
        <v-progress-circular v-if="loading" indeterminate size="28" width="3" :color="color" />
        <div v-else class="text-headline-medium font-weight-bold">{{ value }}</div>
        <div class="text-body-medium text-medium-emphasis">{{ label }}</div>
      </div>
    </div>
  </v-card>
</template>
