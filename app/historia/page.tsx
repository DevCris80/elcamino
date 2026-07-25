import { getPhotosByMonth } from "@/lib/get-photos"
import TimelineClient from "./timeline-client"

export default function HistoriaPage() {
  const months = getPhotosByMonth()
  return <TimelineClient months={months} />
}
