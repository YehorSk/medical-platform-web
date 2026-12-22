<template>
  <v-main>
    <v-empty-state
      icon="mdi-map-marker-question-outline"
      :title="$t('notFound.title')"
      :text="$t('notFound.text')"
    >
      <template #actions>
        <v-btn color="primary" variant="flat" :to="{ name: 'dashboard' }">
          {{ $t('notFound.back') }}
        </v-btn>
      </template>
    </v-empty-state>
  </v-main>
</template>
