<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})
</script>

<template>
  <header class="d-flex flex-wrap align-center justify-space-between ga-4 mb-6">
    <div>
      <h1 class="text-headline-medium font-weight-bold">{{ title }}</h1>
      <p v-if="subtitle" class="text-body-large text-medium-emphasis">{{ subtitle }}</p>
    </div>
    <slot name="actions" />
  </header>
</template>
