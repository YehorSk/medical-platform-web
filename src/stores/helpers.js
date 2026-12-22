// Lower case without accents, so "kovac" also finds "Kováč"
function normalize(text) {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}

export function matchesSearch(search, ...fields) {
  const query = normalize(search ?? '')
  return fields.some((field) => normalize(field ?? '').includes(query))
}

export function fullName(user) {
  return [user.title, user.firstName, user.lastName].filter(Boolean).join(' ')
}
