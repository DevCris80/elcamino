"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { MonthGroup } from "@/lib/photos"

export default function TimelineClient({ months }: { months: MonthGroup[] }) {
  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-serif font-bold text-white text-center mb-4"
        >
          Nuestra Historia
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center text-white/60 mb-16 max-w-lg mx-auto"
        >
          Cada mes, un recuerdo. Cada foto, un pedacito de nosotros.
        </motion.p>

        <div className="relative">
          <div 
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 z-0 shadow-[0_0_10px_rgba(255,255,255,0.8)]"
            style={{ backgroundColor: '#ffffff' }}
          />

            {months.map((group, index) => (
              <TimelineMonth
                key={`${group.year}-${group.month}`}
                group={group}
                index={index}
              />
            ))}
        </div>
      </div>
    </div>
  )
}

function TimelineMonth({ group, index }: { group: MonthGroup; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const isLeft = index % 2 === 0
  const hasMore = group.photos.length > 3
  const hiddenPhotos = hasMore ? group.photos.slice(3) : []

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className={`relative flex flex-col md:flex-row items-start gap-6 mb-16 ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      <div className={`flex-1 ${isLeft ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
        <div
          className={`glass-card p-6 ${
            group.isDifficult
              ? "border-red-400/30 bg-red-500/10"
              : group.isSpecial
              ? "border-pink-400/30 bg-pink-500/10"
              : ""
          }`}
        >
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            {group.isDifficult && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-300 border border-red-400/20">
                Difícil
              </span>
            )}
            {group.isSpecial && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-400/20">
                Especial ❤️
              </span>
            )}
          </div>

          <h3 className={`text-xl font-serif font-bold text-white mb-2 ${isLeft ? "md:text-right" : "md:text-left"}`}>
            {group.label}
          </h3>
          <p className={`text-sm text-white/50 mb-4 ${isLeft ? "md:text-right" : "md:text-left"}`}>
            {group.photos.length} foto{group.photos.length !== 1 ? "s" : ""}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {group.photos.slice(0, 3).map((photo) => (
              <a
                key={photo.filename}
                href={`/galeria?foto=${photo.filename}`}
                className="block aspect-square rounded-lg overflow-hidden bg-purple-deep/50 group"
              >
                <img
                  src={`/nosotros/${photo.filename}`}
                  alt={photo.label || `Foto ${photo.day}/${photo.month}/${photo.year}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </a>
            ))}
          </div>

          <AnimatePresence>
            {expanded && hiddenPhotos.length > 0 && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-white/10 mt-2">
                  {hiddenPhotos.map((photo) => (
                    <a
                      key={photo.filename}
                      href={`/galeria?foto=${photo.filename}`}
                      className="block aspect-square rounded-lg overflow-hidden bg-purple-deep/50 group"
                    >
                      <img
                        src={`/nosotros/${photo.filename}`}
                        alt={photo.label || `Foto ${photo.day}/${photo.month}/${photo.year}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        loading="lazy"
                      />
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {hasMore && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="w-full mt-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white/80 text-sm font-medium hover:bg-white/20 transition-all cursor-pointer"
            >
              {expanded
                ? `Mostrar menos`
                : `Ver +${hiddenPhotos.length} foto${hiddenPhotos.length !== 1 ? "s" : ""}`}
            </button>
          )}
        </div>
      </div>

      <div className="hidden md:flex items-center justify-center w-8 shrink-0">
        <div
          className={`w-4 h-4 rounded-full border-2 ${
            group.isDifficult
              ? "border-red-400 bg-red-500/40"
              : group.isSpecial
              ? "border-pink-400 bg-pink-500/40"
              : "border-white/50 bg-white/20"
          }`}
        />
      </div>

      <div className="flex-1 hidden md:block" />
    </motion.div>
  )
}
