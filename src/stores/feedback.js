import { defineStore } from 'pinia'
import { ref } from 'vue'

import i18n from '@/plugins/i18n'

// Loading state per action, plus one place that shows success and error messages
export const useFeedbackStore = defineStore('feedback', () => {
  const running = ref(new Set())
  const visible = ref(false)
  const type = ref('success')
  const message = ref('') // translation key

  function show(newType, key) {
    type.value = newType
    message.value = key
    visible.value = true
  }

  function isLoading(key) {
    return running.value.has(key)
  }

  // Returns true only if the action succeeded, so screens never treat a failure as a success
  async function run(key, action, { success } = {}) {
    running.value.add(key)
    try {
      await action()
      if (success) show('success', success)
      return true
    } catch (error) {
      const errorKey = `errors.${error?.errorCode}`
      show('error', i18n.global.te(errorKey) ? errorKey : 'errors.unknown')
      return false
    } finally {
      running.value.delete(key)
    }
  }

  return { visible, type, message, isLoading, run }
})
