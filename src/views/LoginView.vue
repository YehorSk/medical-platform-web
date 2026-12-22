<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import LoginForm from '@/components/auth/LoginForm.vue'
import OtpForm from '@/components/auth/OtpForm.vue'
import AppLogo from '@/components/layout/AppLogo.vue'
import LanguageSwitcher from '@/components/layout/LanguageSwitcher.vue'

const router = useRouter()
const email = ref('')
const codeStep = ref(false)
</script>

<template>
  <v-main>
    <v-container class="fill-height d-flex flex-column align-center justify-center">
      <v-card class="pa-6 pa-sm-8" width="100%" max-width="440">
        <div class="d-flex align-center justify-space-between mb-8">
          <AppLogo />
          <LanguageSwitcher />
        </div>

        <OtpForm
          v-if="codeStep"
          :email="email"
          @success="router.push({ name: 'dashboard' })"
          @back="codeStep = false"
        />
        <LoginForm v-else v-model:email="email" @success="codeStep = true" />

        <v-alert type="info" variant="tonal" density="compact" class="mt-6">
          {{ $t(codeStep ? 'otp.demo' : 'login.demo') }}
        </v-alert>
      </v-card>
    </v-container>
  </v-main>
</template>
