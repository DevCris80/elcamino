export interface Photo {
  filename: string
  date: Date
  year: number
  month: number
  day: number
  label: string
}

export interface MonthGroup {
  year: number
  month: number
  label: string
  photos: Photo[]
  isDifficult?: boolean
  isSpecial?: boolean
}

export function parseDate(filename: string): Date | null {
  let match: RegExpMatchArray | null

  match = filename.match(/^(\d{4})(\d{2})(\d{2})_\d{6}/)
  if (match) {
    return new Date(+match[1], +match[2] - 1, +match[3])
  }

  match = filename.match(/^IMG[_-](\d{4})(\d{2})(\d{2})/)
  if (match) {
    return new Date(+match[1], +match[2] - 1, +match[3])
  }

  return null
}

export const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
]

export const PHOTO_NAMES: Record<string, string> = {
  'IMG_20240726_190516': 'Noche especial',
  'IMG_20240726_200827': 'Noche especial',
  'IMG-20240727-WA0038': 'Nuestra primera foto juntos',
  'IMG_20240802_214414': 'Agosto inolvidable',
  'IMG_20240923_133632': 'Risas en septiembre',
  'IMG_20241101_190333': 'Noviembre contigo',
  '20251101_230256': 'Noche de noviembre',
  '20251227_191923': 'Diciembre difícil',
  '20251228_200149': 'Fin de año juntos',
  '20260122_181959': 'Enero - tiempos duros',
  '20260125_165227': 'Saliendo adelante',
  '20260310_170511': 'Primera luz de marzo',
  '20260628_095917': 'Renacer',
  '20260719_103847': 'Casi 2 años ❤️',
}

export function groupByMonth(photos: Photo[]): MonthGroup[] {
  const groups: Record<string, MonthGroup> = {}

  for (const photo of photos) {
    const key = `${photo.year}-${photo.month}`
    if (!groups[key]) {
      groups[key] = {
        year: photo.year,
        month: photo.month,
        label: `${MONTHS[photo.month - 1]} ${photo.year}`,
        photos: [],
      }
    }
    groups[key].photos.push(photo)
  }

  const result = Object.values(groups).sort(
    (a, b) => a.year - b.year || a.month - b.month
  )

  for (const group of result) {
    if (group.year === 2025 && group.month === 12) {
      group.isDifficult = true
    }
    if (group.year === 2026 && group.month === 1) {
      group.isDifficult = true
    }
    if (group.year === 2026 && (group.month === 3 || group.month === 6 || group.month === 7)) {
      group.isSpecial = true
    }
  }

  return result
}
