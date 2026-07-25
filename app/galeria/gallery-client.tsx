"use client"

import { useState, useCallback, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { Photo } from "@/lib/photos"

export default function GalleryClient({ photos }: { photos: Photo[] }) {
  const [selected, setSelected] = useState<Photo | null>(null)

  const close = useCallback(() => setSelected(null), [])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const foto = params.get("foto")
    if (foto) {
      const found = photos.find((p) => p.filename === foto)
      if (found) setSelected(found)
      window.history.replaceState({}, "", "/galeria")
    }
  }, [photos])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      if (e.key === "ArrowLeft" && selected) {
        const idx = photos.findIndex((p) => p.filename === selected.filename)
        if (idx > 0) setSelected(photos[idx - 1])
      }
      if (e.key === "ArrowRight" && selected) {
        const idx = photos.findIndex((p) => p.filename === selected.filename)
        if (idx < photos.length - 1) setSelected(photos[idx + 1])
      }
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [selected, photos, close])

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
          Nuestra Galería
        </h1>
        <p className="text-white/60 max-w-lg mx-auto">
          {photos.length} momentos que atesoro
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {photos.map((photo, i) => (
          <motion.button
            key={photo.filename}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.02, duration: 0.4 }}
            onClick={() => setSelected(photo)}
            className="group relative w-full overflow-hidden rounded-xl break-inside-avoid transition-transform hover:scale-[1.02] cursor-pointer"
          >
            <img
              src={`/nosotros/${photo.filename}`}
              alt={photo.label || `Foto ${photo.day}/${photo.month}/${photo.year}`}
              className="w-full h-auto object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <div className="text-left">
                <p className="text-white text-sm font-medium">
                  {photo.day}/{photo.month}/{photo.year}
                </p>
                {photo.label && (
                  <p className="text-pink-light text-xs">{photo.label}</p>
                )}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[90vh] flex flex-col"
            >
              <button
                onClick={close}
                className="absolute -top-10 right-0 text-white/60 hover:text-white text-2xl z-10"
              >
                ✕
              </button>

              <img
                src={`/nosotros/${selected.filename}`}
                alt={selected.label || `Foto ${selected.day}/${selected.month}/${selected.year}`}
                className="w-full max-h-[80vh] object-contain rounded-xl"
              />

              <div className="flex items-center justify-between mt-4 px-2">
                <p className="text-white/80 text-sm">
                  {selected.day}/{selected.month}/{selected.year}
                  {selected.label && ` — ${selected.label}`}
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      const idx = photos.findIndex(
                        (p) => p.filename === selected.filename
                      )
                      if (idx > 0) setSelected(photos[idx - 1])
                    }}
                    className="text-white/60 hover:text-white transition-colors"
                    disabled={
                      photos.findIndex((p) => p.filename === selected.filename) === 0
                    }
                  >
                    ← Anterior
                  </button>
                  <button
                    onClick={() => {
                      const idx = photos.findIndex(
                        (p) => p.filename === selected.filename
                      )
                      if (idx < photos.length - 1)
                        setSelected(photos[idx + 1])
                    }}
                    className="text-white/60 hover:text-white transition-colors"
                    disabled={
                      photos.findIndex((p) => p.filename === selected.filename) ===
                      photos.length - 1
                    }
                  >
                    Siguiente →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
