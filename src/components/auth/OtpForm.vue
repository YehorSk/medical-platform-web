<script setup>
import { computed, nextTick, onBeforeUnmount, ref, useTemplateRef } from 'vue'

import * as api from '@/mocks/api'
import { useFeedbackStore } from '@/stores/feedback'

const CODE_LENGTH = 6
const RESEND_SECONDS = 60

const props = defineProps({
  email: { type: String, required: true },
})
const emit = defineEmits(['success', 'back'])

const feedback = useFeedbackStore()
const otpInput = useTemplateRef('otpInput')
const code = ref('')
const secondsLeft = ref(0)
let timer = null

const verifying = computed(() => feedback.isLoading('auth.verify'))
// a•••@example.com: enough to recognise the address without showing it in full
const maskedEmail = computed(() => props.email.replace(/^(.).*(?=@)/, '$1•••'))

function startCountdown() {
  clearInterval(timer)
  const end = Date.now() + RESEND_SECONDS * 1000
  secondsLeft.value = RESEND_SECONDS
  timer = setInterval(() => {
    secondsLeft.value = Math.max(0, Math.ceil((end - Date.now()) / 1000))
    if (!secondsLeft.value) clearInterval(timer)
  }, 1000)
}

async function clearCode() {
  code.value = ''
  await nextTick() // the input is disabled while verifying, so wait until it can take focus
  otpInput.value?.focus()
}

// Runs from both the last digit and the button, so ignore a second call while one is running
async function verify() {
  if (verifying.value || code.value.length !== CODE_LENGTH) return
  const ok = await feedback.run('auth.verify', () => api.verifyLoginCode(code.value))
  if (ok) emit('success')
  else clearCode()
}

async function resend() {
  const ok = await feedback.run('auth.resend', () => api.resendLoginCode(), {
    success: 'otp.resent',
  })
  if (ok) {
    startCountdown()
    clearCode()
  }
}

startCountdown()
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <h1 class="text-headline-small font-weight-bold">{{ $t('otp.title') }}</h1>
  <p class="text-body-medium text-medium-emphasis mb-4">
    {{ $t('otp.subtitle', { email: maskedEmail }) }}
  </p>

  <form @submit.prevent="verify">
    <v-otp-input
      ref="otpInput"
      v-model="code"
      :length="CODE_LENGTH"
      label="otp.label"
      :disabled="verifying"
      autofocus
      class="mb-2"
      @finish="verify"
    />
    <v-btn
      type="submit"
      color="primary"
      variant="flat"
      size="large"
      block
      :loading="verifying"
      :disabled="code.length !== CODE_LENGTH"
    >
      {{ $t('otp.submit') }}
    </v-btn>
  </form>

  <div class="d-flex flex-wrap justify-space-between ga-2 mt-4">
    <v-btn variant="text" prepend-icon="mdi-arrow-left" :disabled="verifying" @click="$emit('back')">
      {{ $t('otp.back') }}
    </v-btn>
    <span v-if="secondsLeft" class="text-body-medium text-medium-emphasis align-self-center">
      {{ $t('otp.resendIn', { seconds: secondsLeft }) }}
    </span>
    <v-btn
      v-else
      variant="text"
      color="primary"
      :disabled="verifying"
      :loading="feedback.isLoading('auth.resend')"
      @click="resend"
    >
      {{ $t('otp.resend') }}
    </v-btn>
  </div>
</template>
