<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const emit = defineEmits(['success'])
const email = defineModel('email', { type: String, required: true })

const { t } = useI18n()
const password = ref('')
const showPassword = ref(false)

const required = (v) => !!v || t('validation.required')
const validEmail = (v) => /^\S+@\S+\.\S+$/.test(v) || t('validation.email')

async function submit(event) {
  const { valid } = await event
  if (valid) emit('success')
}
</script>

<template>
  <h1 class="text-headline-small font-weight-bold">{{ $t('login.title') }}</h1>
  <p class="text-body-medium text-medium-emphasis mb-6">{{ $t('login.subtitle') }}</p>

  <v-form validate-on="invalid-input lazy" @submit.prevent="submit">
    <v-text-field
      v-model="email"
      type="email"
      autocomplete="username"
      :label="$t('login.email')"
      :rules="[required, validEmail]"
      prepend-inner-icon="mdi-email-outline"
      class="mb-2"
    />
    <v-text-field
      v-model="password"
      :type="showPassword ? 'text' : 'password'"
      autocomplete="current-password"
      :label="$t('login.password')"
      :rules="[required]"
      prepend-inner-icon="mdi-lock-outline"
      class="mb-2"
    >
      <template #append-inner>
        <v-btn
          :icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
          :aria-label="$t(showPassword ? 'login.hidePassword' : 'login.showPassword')"
          variant="text"
          size="small"
          @click="showPassword = !showPassword"
        />
      </template>
    </v-text-field>
    <v-btn type="submit" color="primary" variant="flat" size="large" block>
      {{ $t('login.submit') }}
    </v-btn>
  </v-form>
</template>
