"use client"

import { useRef, useState } from "react"
import { motion } from "framer-motion"
import html2canvas from "html2canvas"
import { jsPDF } from "jspdf"

const letterContent = {
  paragraphs: [
    "Amor de mi vida💜...",
    "Han pasado dos años desde que todo comenzó, y cada día a tu lado ha sido un regalo. Recuerdo cada sonrisa, cada abrazo, cada momento que hemos compartido. Tú has hecho de mi vida algo más bonito, más lleno de luz.",
    "Gracias por estar a mi lado en los momentos difíciles y por celebrar juntos los buenos. Gracias por ser tú, por tu paciencia, por tu amor.",
    "Este es solo el comienzo de nuestra historia, y quiero vivir cada capítulo a tu lado. Y este segundo capítulo de nuestra historia es solo el inicio de muchos más que quiero compartir contigo.",
    "Agradecido de corazon, por tenerte en mi vida. Eres mi compañera, mi amiga, mi confidente y mi amor eterno.",
    "Mujer de mi vida, mujer de mis ojos, solo una mujer como tú me hace sonreir, me hace sentir vivo y me hace querer ser mejor cada día.",
    "Me inspiras a ser la mejor versión de mí mismo, y por eso te amo con todo mi corazón.",
    "Te amo más de lo que las palabras pueden expresar, y estoy emocionado por todo lo que nos espera en el futuro.",
    "Feliz aniversario, mi amor. Que este sea solo el comienzo de muchos años más juntos.",
  ],
}

function buildPdfHtml(): string {
  const paras = letterContent.paragraphs.map((p) => `<p style="font-size:18px;margin-bottom:10px;color:#374151;font-family:Georgia,'Times New Roman',serif;line-height:1.5">${p}</p>`).join("")

  return `
    <div style="width:800px;padding:80px 64px;background:linear-gradient(135deg,#fdf2f8 0%,#f3e8ff 30%,#ede9fe 60%,#fce7f3 100%);font-family:Georgia,'Times New Roman',serif;color:#374151;line-height:1.8">
      <div style="text-align:center;margin-bottom:32px">
        <div style="font-size:48px;margin-bottom:16px">💌</div>
        <h1 style="font-size:27px;font-weight:bold;color:#4c1d95;margin:0 0 8px;font-family:Georgia,'Times New Roman',serif">Sharik Tatiana Zapata Peralta</h1>
        <div style="width:80px;height:1px;background:linear-gradient(to right,#c4b5fd,#f472b6,#c4b5fd);margin:16px auto"></div>
        <p style="font-size:14px;color:#7c3aed;opacity:0.6">26 de Julio de 2026</p>
      </div>
      ${paras}
      <div style="text-align:right;margin-top:40px;padding-top:16px;border-top:1px solid rgba(196,181,253,0.5)">
        <p style="font-size:18px;color:#4c1d95;margin:0;font-family:Georgia,'Times New Roman',serif">Con todo mi amor,</p>
        <p style="font-size:22px;font-weight:bold;color:#4c1d95;margin:2px 0 0;font-family:Georgia,'Times New Roman',serif">Cris</p>
      </div>
      <div style="text-align:center;margin-top:18px;font-size:23px;opacity:0.6">🌹 💜 🩷 🌹</div>
    </div>
  `
}

export default function CartaPage() {
  const screenRef = useRef<HTMLDivElement>(null)
  const [downloading, setDownloading] = useState(false)

  const handleDownload = async () => {
    if (downloading) return
    setDownloading(true)

    const tempDiv = document.createElement("div")
    tempDiv.innerHTML = buildPdfHtml()
    tempDiv.style.position = "fixed"
    tempDiv.style.left = "9999px"
    tempDiv.style.top = "0"
    document.body.appendChild(tempDiv)

    try {
      await new Promise((r) => setTimeout(r, 200))

      const canvas = await html2canvas(tempDiv, {
        scale: 3,
        backgroundColor: "#ffffff",
        logging: false,
      })

      const imgData = canvas.toDataURL("image/jpeg", 0.95)
      const pdf = new jsPDF({ orientation: "p", unit: "mm", format: "a4" })
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width

      let heightLeft = pdfHeight
      const pageHeight = pdf.internal.pageSize.getHeight()

      pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight)
      heightLeft -= pageHeight

      while (heightLeft > 0) {
        const offset = pdfHeight - heightLeft
        pdf.addPage()
        pdf.addImage(imgData, "JPEG", 0, -offset, pdfWidth, pdfHeight)
        heightLeft -= pageHeight
      }

      pdf.save("carta-sharik.pdf")
    } catch (err) {
      console.error("Error al descargar PDF:", err)
    } finally {
      document.body.removeChild(tempDiv)
      setDownloading(false)
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
          Una Carta para Ti
        </h1>
        <p className="text-white/60 max-w-lg mx-auto">
          Haz clic en &quot;Descargar PDF&quot; para guardar esta carta.
        </p>
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="mt-6 px-8 py-3 rounded-full bg-white/10 border border-white/20 text-white font-medium hover:bg-white/20 transition-all disabled:opacity-50"
        >
          {downloading ? "Generando..." : "Descargar PDF"}
        </button>
      </motion.div>

      <div className="max-w-3xl mx-auto flex justify-center" ref={screenRef}>
        <div className="w-full max-w-[800px] bg-gradient-letter rounded-2xl p-10 md:p-16 shadow-2xl"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(236, 72, 153, 0.06) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(167, 139, 250, 0.06) 0%, transparent 50%)",
          }}
        >
          <div className="text-center mb-10">
            <div className="text-5xl mb-4">💌</div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-purple-900">
              Sharik Tatiana Zapata Peralta
            </h2>
            <div className="w-20 h-px bg-gradient-to-r from-purple-300 via-pink-400 to-purple-300 mx-auto mt-4" />
            <p className="text-purple-600/60 text-sm mt-2">26 de Julio de 2026</p>
          </div>

          <div className="space-y-4 leading-relaxed">
            {letterContent.paragraphs.map((text, i) => (
              <p key={i} className="font-serif text-lg leading-relaxed text-gray-700">
                {text}
              </p>
            ))}
          </div>

          <div className="text-right mt-8 pt-4 border-t border-purple-200/50">
            <p className="font-serif text-lg text-purple-900">Con todo mi amor,</p>
            <p className="font-serif text-xl font-bold text-purple-900">Cris</p>
          </div>

          <div className="flex justify-center gap-2 mt-8 text-2xl opacity-60">
            <span>🌹</span>
            <span>💜</span>
            <span>🩷</span>
            <span>🌹</span>
          </div>
        </div>
      </div>
    </div>
  )
}
