"use client"

import { useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

export default function Home() {
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95])

  return (
    <div className="relative min-h-screen">
      <motion.div
        className="fixed inset-0 bg-gradient-hero"
        style={{ opacity, scale }}
      />

      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
      </div>
    </div>
  )
}

function HeroSection() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={mounted ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest uppercase rounded-full glass text-white/80">
          26 de Julio de 2026
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={mounted ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-white mb-6"
      >
        2 Años
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={mounted ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
        className="text-xl md:text-2xl text-white/70 font-light max-w-xl mb-12"
      >
        Nuestro camino juntos
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={mounted ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
        className="flex gap-4"
      >
        <a
          href="/historia"
          className="px-8 py-3 rounded-full bg-white/10 border border-white/20 text-white font-medium hover:bg-white/20 transition-all"
        >
          Nuestra Historia
        </a>
        <a
          href="/carta"
          className="px-8 py-3 rounded-full glass text-white/80 font-medium hover:bg-white/10 transition-all"
        >
          Leer Carta
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : {}}
        transition={{ duration: 1.5, delay: 1.2 }}
        className="absolute bottom-10"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-pink-main"
          />
        </div>
      </motion.div>
    </section>
  )
}

function AboutSection() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <section className="relative z-10 px-6 py-32">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
            Sharik & Cris
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            26 de julio de 2024 — el día que todo comenzó. Dos años después,
            cada momento a tu lado ha sido un regalo.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              number: "118",
              label: "Fotos",
              desc: "momentos capturados",
            },
            {
              number: "2",
              label: "Años",
              desc: "de amor y crecimiento",
            },
            {
              number: "∞",
              label: "Recuerdos",
              desc: "que vivirán por siempre",
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-card p-8 text-center"
            >
              <div className="text-4xl font-serif font-bold text-white mb-2">
                {item.number}
              </div>
              <div className="text-lg font-semibold text-white/80 mb-1">
                {item.label}
              </div>
              <div className="text-sm text-white/40">{item.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
