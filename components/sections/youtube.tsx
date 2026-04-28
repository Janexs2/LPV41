"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import { Youtube, Check } from "lucide-react"

const conteudos = [
  "Vídeos educativos sobre autismo e TDAH",
  "Dicas práticas de alimentação e nutrição",
  "Receitas adaptadas para crianças atípicas",
  "Depoimentos de famílias atendidas",
  "Orientações sobre suplementação",
  "Respostas para suas dúvidas frequentes",
]

export function YouTubeSection() {
  return (
    <section className="relative overflow-hidden" style={{ background: '#565455', paddingTop: 'clamp(48px, 6vw, 120px)', paddingBottom: 'clamp(48px, 6vw, 120px)' }}>
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "256px",
        }}
      />

      <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-px" style={{ background: '#edd896' }} />
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase" style={{ color: '#edd896', fontFamily: 'var(--font-sans)' }}>Conteúdo gratuito</span>
            <div className="w-10 h-px" style={{ background: '#edd896' }} />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl uppercase leading-[0.92] mb-3" style={{ color: '#f4efec' }}>
            CONTEÚDO EXCLUSIVO<br />
            NO{" "}
            <span style={{ color: '#FF0000' }}>YOUTUBE</span>
          </h2>
          <p className="text-sm max-w-xs mx-auto" style={{ color: 'rgba(244,239,236,0.5)', fontFamily: 'var(--font-sans)', lineHeight: 1.7 }}>
            Acesso gratuito a conteúdo especializado para famílias atípicas.
          </p>
        </motion.div>

        {/* Video embed */}
        <motion.div
          className="rounded-2xl overflow-hidden mb-7"
          style={{ aspectRatio: '16/9', boxShadow: '0 20px 60px rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.06)' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${CONFIG.youtubeVideoId}?rel=0&modestbranding=1`}
            title="Canal Joice Mazzini — Nutrição e Autismo"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ display: 'block', border: 'none', width: '100%', height: '100%', minHeight: 200 }}
          />
        </motion.div>

        {/* Content list + CTA */}
        <motion.div
          className="flex flex-col sm:flex-row gap-5 items-start justify-between"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          {/* Always 2-col grid */}
          <div className="grid grid-cols-2 gap-2 flex-1">
            {conteudos.map((c) => (
              <div key={c} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(237,216,150,0.15)', border: '1px solid rgba(237,216,150,0.25)' }}>
                  <Check className="w-2.5 h-2.5" style={{ color: '#edd896' }} />
                </div>
                <span className="text-xs leading-snug" style={{ color: 'rgba(244,239,236,0.7)', fontFamily: 'var(--font-sans)' }}>{c}</span>
              </div>
            ))}
          </div>

          <div className="flex-shrink-0 w-full sm:w-auto">
            <a
              href={CONFIG.youtubeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex w-full sm:w-auto items-center justify-center gap-2 px-7 py-3.5 font-bold text-sm tracking-widest uppercase rounded-full transition-shadow duration-300 whitespace-nowrap"
              style={{ background: '#FF0000', color: 'white', boxShadow: '0 6px 24px rgba(255,0,0,0.3)', fontFamily: 'var(--font-sans)' }}
            >
              <Youtube className="w-4 h-4" />
              Inscrever no Canal
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
