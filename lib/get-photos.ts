import fs from 'fs'
import path from 'path'
import { parseDate, PHOTO_NAMES, groupByMonth, type Photo, type MonthGroup } from './photos'

export function getAllPhotos(): Photo[] {
  const photos: Photo[] = []
  const dir = path.join(process.cwd(), 'public', 'nosotros')

  let files: string[]
  try {
    files = fs.readdirSync(dir)
  } catch {
    return photos
  }

  for (const file of files) {
    if (!file.endsWith('.webp')) continue
    const date = parseDate(file)
    if (!date) continue
    photos.push({
      filename: file,
      date,
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      day: date.getDate(),
      label: PHOTO_NAMES[file.replace('.webp', '')] || '',
    })
  }

  photos.sort((a, b) => a.date.getTime() - b.date.getTime())
  return photos
}

export function getPhotosByMonth(): MonthGroup[] {
  const photos = getAllPhotos()
  return groupByMonth(photos)
}
