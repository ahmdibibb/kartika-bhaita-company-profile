export const projectCategoryOptions = [
  { label: 'Gedung & Bangunan', value: 'gedung-bangunan' },
  { label: 'Infrastruktur & Jalan', value: 'infrastruktur-jalan' },
  { label: 'Industri & Pabrik', value: 'industri-pabrik' },
  { label: 'Konsultansi Teknik', value: 'konsultansi-teknik' }
] as const

export function projectCategoryLabel(value: string | undefined): string | undefined {
  if (!value) {
    return undefined
  }

  return projectCategoryOptions.find((option) => option.value === value)?.label || value
}
