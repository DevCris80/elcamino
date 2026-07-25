import { getAllPhotos } from "@/lib/get-photos"
import GalleryClient from "./gallery-client"

export default function GaleriaPage() {
  const photos = getAllPhotos()
  return <GalleryClient photos={photos} />
}
