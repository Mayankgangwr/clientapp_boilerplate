// src/utils/formatDate.ts
export const formatDate = (iso?: string) => {
  if (!iso) return ''
  const d = new Date(iso)
  return d.toLocaleString()
}

export default formatDate
