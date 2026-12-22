// Stand-in for the backend. Replace these functions with real requests when the API is connected.
// Changes live in memory only and reset when the page reloads.
import * as data from './data'

const specializations = structuredClone(data.specializations)
const doctors = structuredClone(data.doctors)

const delay = () => new Promise((resolve) => setTimeout(resolve, 350))

// Same `errorCode` field as the backend's ErrorResponse
function fail(errorCode) {
  throw Object.assign(new Error(errorCode), { errorCode })
}

function findSpecialization(id) {
  return specializations.find((s) => s.id === id) ?? fail('SPECIALIZATION_NOT_FOUND')
}

function assertNameIsFree(name, exceptId) {
  const taken = specializations.some(
    (s) => s.id !== exceptId && s.name.toLowerCase() === name.toLowerCase(),
  )
  if (taken) fail('SPECIALIZATION_EXISTS')
}

export async function getDoctors() {
  await delay()
  return doctors.map(({ specializationId, ...doctor }) => ({
    ...structuredClone(doctor),
    specialization: specializationId ? { ...findSpecialization(specializationId) } : null,
  }))
}

export async function setDoctorApproval(doctorId, status) {
  await delay()
  const doctor = doctors.find((d) => d.id === doctorId) ?? fail('DOCTOR_NOT_EXIST')
  doctor.approved = status
  doctor.approvedAt = new Date().toISOString()
}

export async function getSpecializations() {
  await delay()
  return structuredClone(specializations)
}

export async function createSpecialization({ name }) {
  await delay()
  assertNameIsFree(name)
  specializations.push({ id: crypto.randomUUID(), name })
}

export async function updateSpecialization(id, { name }) {
  await delay()
  const specialization = findSpecialization(id)
  assertNameIsFree(name, id)
  specialization.name = name
}

export async function deleteSpecialization(id) {
  await delay()
  const index = specializations.indexOf(findSpecialization(id))
  if (doctors.some((d) => d.specializationId === id)) fail('SPECIALIZATION_IN_USE')
  specializations.splice(index, 1)
}

// Demo only: any code works except 000000, which shows the error state.
// The real check must happen on the backend, before it returns any tokens.
export async function verifyLoginCode(code) {
  await delay()
  if (code === '000000') fail('INVALID_LOGIN_CODE')
}

export async function resendLoginCode() {
  await delay()
}
