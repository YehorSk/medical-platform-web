<script setup>
defineProps({
  // One entry of a status map, such as DOCTOR_STATUS
  status: { type: Object, required: true },
})
</script>

<template>
  <v-chip :color="status.color" size="small">
    <v-icon :icon="status.icon" start />
    <!-- Dark text: the status colors are too light to read as text -->
    <span class="label">{{ $t(status.label) }}</span>
  </v-chip>
</template>

<style scoped>
.label {
  color: rgb(var(--v-theme-on-surface));
}
</style>
