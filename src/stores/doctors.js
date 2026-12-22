import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import * as api from '@/mocks/api'
import { useFeedbackStore } from './feedback'

export const useDoctorsStore = defineStore('doctors', () => {
  const feedback = useFeedbackStore()
  const list = ref([])

  const approvedCount = computed(() => list.value.filter((d) => d.approved).length)
  const notApproved = computed(() => list.value.filter((d) => !d.approved))

  function fetchAll() {
    return feedback.run('doctors.fetch', async () => {
      list.value = await api.getDoctors()
    })
  }

  function setApproval(id, approved) {
    return feedback.run(
      `doctors.approval.${id}`,
      async () => {
        await api.setDoctorApproval(id, approved)
        list.value = await api.getDoctors()
      },
      { success: approved ? 'doctors.messages.approved' : 'doctors.messages.revoked' },
    )
  }

  return { list, approvedCount, notApproved, fetchAll, setApproval }
})
