// The backend stores approval as a single boolean, so there are only two statuses
export const DOCTOR_STATUS = {
  approved: { color: 'success', icon: 'mdi-check-circle-outline', label: 'doctors.status.approved' },
  notApproved: { color: 'warning', icon: 'mdi-clock-outline', label: 'doctors.status.notApproved' },
}

export function doctorStatusKey(doctor) {
  return doctor.approved ? 'approved' : 'notApproved'
}
