<script setup>
defineProps({
  label: { type: String, required: true },
})

const search = defineModel({ type: String, default: '' })
</script>

<template>
  <v-text-field
    :model-value="search"
    :label="label"
    prepend-inner-icon="mdi-magnify"
    clearable
    hide-details
    @update:model-value="search = $event ?? ''"
  />
</template>
