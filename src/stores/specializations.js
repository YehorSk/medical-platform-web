import { defineStore } from 'pinia'
import { ref } from 'vue'

import * as api from '@/mocks/api'
import { useFeedbackStore } from './feedback'

export const useSpecializationsStore = defineStore('specializations', () => {
  const feedback = useFeedbackStore()
  const list = ref([])

  function fetchAll() {
    return feedback.run('specializations.fetch', async () => {
      list.value = await api.getSpecializations()
    })
  }

  function save({ id, name }) {
    return feedback.run(
      'specializations.save',
      async () => {
        if (id) await api.updateSpecialization(id, { name })
        else await api.createSpecialization({ name })
        list.value = await api.getSpecializations()
      },
      { success: id ? 'specializations.messages.updated' : 'specializations.messages.created' },
    )
  }

  function remove(id) {
    return feedback.run(
      'specializations.remove',
      async () => {
        await api.deleteSpecialization(id)
        list.value = await api.getSpecializations()
      },
      { success: 'specializations.messages.deleted' },
    )
  }

  return { list, fetchAll, save, remove }
})
