// Invented data only. Never put real people or patient data here.
const specialization = (n, name) => ({ id: `00000000-0000-4000-8000-0000000001${n}`, name })

export const specializations = [
  specialization('01', 'Cardiology'),
  specialization('02', 'Dermatology'),
  specialization('03', 'Neurology'),
  specialization('04', 'Oncology'),
  specialization('05', 'Orthopedics'),
  specialization('06', 'Pediatrics'),
  specialization('07', 'Psychiatry'),
  specialization('08', 'Radiology'),
  specialization('09', 'Surgery'),
  specialization('10', 'Urology'),
]

const clinics = [
  { id: 'clinic-1', name: 'Demo klinika Nitra', address: 'Ukážková 1', phone: '', city: 'Nitra' },
  { id: 'clinic-2', name: 'Demo poliklinika', address: 'Vzorová 12', phone: '', city: 'Bratislava' },
]

const doctor = (n, title, firstName, lastName, spec, clinic, approved, createdAt) => ({
  id: `00000000-0000-4000-8000-0000000002${n}`,
  licenseNumber: `DEMO-10${n}`,
  createdAt,
  approved,
  approvedAt: approved ? '2026-12-01T09:00:00Z' : null,
  specializationId: spec === null ? null : specializations[spec].id,
  workplace:
    clinic === null
      ? null
      : { id: `workplace-${n}`, roomNumber: `1${n}`, clinic: clinics[clinic] },
  user: {
    id: `00000000-0000-4000-8000-0000000003${n}`,
    title,
    firstName,
    lastName,
    email: `doctor${n}@example.com`,
    phone: `+421 900 000 0${n}`,
  },
})

export const doctors = [
  doctor('01', 'MUDr.', 'Jana', 'Kováčová', 0, 0, true, '2026-09-14T08:20:00Z'),
  doctor('02', 'MUDr.', 'Peter', 'Horváth', 2, 1, true, '2026-09-21T10:05:00Z'),
  doctor('03', 'MUDr.', 'Lucia', 'Tóthová', 5, 0, true, '2026-10-02T07:45:00Z'),
  doctor('04', 'MUDr.', 'Martin', 'Baláž', 4, 1, true, '2026-10-11T12:30:00Z'),
  doctor('05', 'MUDr.', 'Eva', 'Šimková', 1, 0, true, '2026-10-19T09:10:00Z'),
  doctor('06', '', 'Tomáš', 'Urban', null, null, false, '2026-12-12T14:00:00Z'),
  doctor('07', 'MUDr.', 'Zuzana', 'Krajčírová', 6, 1, false, '2026-12-16T08:40:00Z'),
  doctor('08', 'MUDr.', 'Andrej', 'Ďurica', 8, 0, false, '2026-12-19T11:15:00Z'),
  doctor('09', 'MUDr.', 'Nina', 'Poláková', 0, 1, true, '2026-11-03T13:25:00Z'),
  doctor('10', 'MUDr.', 'Filip', 'Žiak', 7, 0, true, '2026-11-08T15:50:00Z'),
  doctor('11', 'MUDr.', 'Simona', 'Vargová', 3, 1, true, '2026-11-17T10:35:00Z'),
  doctor('12', 'MUDr.', 'Oliver', 'Lukáč', 2, 0, false, '2026-12-21T16:05:00Z'),
]
