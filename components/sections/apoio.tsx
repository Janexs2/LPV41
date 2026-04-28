"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"

export function Apoio() {
  return (
    <section className="relative overflow-hidden" style={{ background: '#f4efec', paddingTop: 'clamp(48px, 6vw, 120px)', paddingBottom: 'clamp(48px, 6vw, 120px)' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="w-10 h-px" style={{ background: '#946e3d' }} />
          <span className="text-[11px] font-bold tracking-[0.3em] uppercase" style={{ color: '#946e3d', fontFamily: 'var(--font-sans)' }}>
            Uma história real
          </span>
        </motion.div>

        {/* ── MOBILE layout (< lg) ── */}
        <div className="lg:hidden flex flex-col items-center gap-10">
          {/* Images column — mobile */}
          <motion.div
            className="relative flex-shrink-0 w-full"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="relative overflow-hidden mx-auto"
              style={{
                width: 'min(240px, 72vw)',
                aspectRatio: '4/5',
                borderRadius: '60% 40% 55% 45% / 50% 60% 40% 50%',
                boxShadow: '0 20px 50px rgba(148,110,61,0.2), 8px 16px 32px rgba(0,0,0,0.1)',
                border: '5px solid white',
                transform: 'rotate(1.5deg)',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CONFIG.fotoApoio}
                alt={`${CONFIG.nome} e ${CONFIG.filhoNome}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
              />
            </div>

            <motion.div
              className="absolute"
              style={{
                bottom: -16,
                right: 0,
                width: 'min(130px, 36vw)',
                aspectRatio: '1/1',
                borderRadius: '45% 55% 40% 60% / 55% 40% 60% 45%',
                overflow: 'hidden',
                boxShadow: '-6px 10px 24px rgba(237,216,150,0.3)',
                border: '4px solid white',
                transform: 'rotate(-2deg)',
              }}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CONFIG.fotoFilho}
                alt={CONFIG.filhoNome}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
              />
            </motion.div>

            <div className="absolute top-4 left-0 w-10 h-10 rounded-full" style={{ background: '#edd896', opacity: 0.5, zIndex: -1 }} />
          </motion.div>

          {/* Text column — mobile */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h2 className="font-serif text-4xl sm:text-5xl uppercase leading-[0.92] mb-6" style={{ color: '#565455' }}>
              VOCÊ NÃO{" "}
              <span style={{ color: '#946e3d' }}>PRECISA</span><br />
              LIDAR SOZINHO
            </h2>
            <div className="space-y-3 mb-8">
              <p className="text-base leading-relaxed" style={{ color: '#565455', fontFamily: 'var(--font-sans)' }}>
                Meu filho {CONFIG.filhoNome} tem TEA. Vivi na pele o que você enfrenta: as noites sem dormir, a seletividade que aperta o coração, a busca incessante por respostas.
              </p>
              <p className="text-base leading-relaxed" style={{ color: '#565455', fontFamily: 'var(--font-sans)' }}>
                Foi essa experiência que transformou minha prática como nutricionista. Hoje, atendo famílias com o mesmo cuidado que gostaria de ter recebido — com empatia, ciência e olhar individualizado.
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
            >
              <a
                href={CONFIG.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-4"
              >
                <span
                  className="relative overflow-hidden inline-flex items-center gap-3 px-7 py-4 text-white font-semibold text-sm uppercase rounded-full transition-all duration-500 group-hover:shadow-lg"
                  style={{
                    background: 'linear-gradient(135deg, #946e3d 0%, #b8894f 50%, #946e3d 100%)',
                    boxShadow: '0 4px 20px rgba(148,110,61,0.35), inset 0 1px 0 rgba(255,255,255,0.15)',
                    fontFamily: 'var(--font-sans)',
                    letterSpacing: '0.15em',
                  }}
                >
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%)' }} />
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0, opacity: 0.9 }}>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Quero esse apoio
                </span>
                <span
                  className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 group-hover:translate-x-1"
                  style={{ background: 'rgba(148,110,61,0.1)', border: '1.5px solid rgba(148,110,61,0.25)', color: '#946e3d' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </a>
              <p className="mt-4 text-xs" style={{ color: 'rgba(86,84,85,0.45)', fontFamily: 'var(--font-sans)' }}>
                Resposta em até 24h · Atendimento online
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* ── DESKTOP layout (≥ lg) — grid 50/50, imagens com profundidade ── */}
        <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 items-center">

          {/* Images column — desktop: âncora de fundo + foto principal + secundária sobreposta */}
          <motion.div
            className="relative flex justify-start items-center"
            style={{ minHeight: 520 }}
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
          >
            {/* Âncora de fundo — profundidade visual */}
            <div
              className="absolute"
              style={{
                inset: 0,
                left: -32,
                background: 'rgba(237,216,150,0.10)',
                borderRadius: '3rem',
                border: '1.5px dashed rgba(148,110,61,0.18)',
                zIndex: 0,
                pointerEvents: 'none',
              }}
            />

            {/* Foto principal — aspect 4/5, grande, profundidade */}
            <div
              className="relative z-10"
              style={{
                width: '100%',
                maxWidth: 380,
                aspectRatio: '4/5',
                borderRadius: '1.5rem',
                overflow: 'hidden',
                border: '4px solid white',
                boxShadow: '0 32px 80px rgba(148,110,61,0.22), 0 8px 24px rgba(0,0,0,0.10)',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CONFIG.fotoApoio}
                alt={`${CONFIG.nome} e ${CONFIG.filhoNome}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
              />
              {/* Overlay sutil de profundidade */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(148,110,61,0.08) 0%, transparent 50%, rgba(201,108,110,0.06) 100%)', pointerEvents: 'none' }} />
            </div>

            {/* Foto secundária — sobreposta bottom-right, z-20 */}
            <motion.div
              className="absolute z-20"
              style={{
                bottom: -24,
                right: -32,
                width: 160,
                height: 160,
                borderRadius: '1rem',
                overflow: 'hidden',
                border: '3px solid white',
                boxShadow: '0 12px 36px rgba(148,110,61,0.22), -4px 8px 20px rgba(0,0,0,0.10)',
                transform: 'rotate(-3deg)',
              }}
              initial={{ opacity: 0, scale: 0.82, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.65, ease: 'easeOut' }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CONFIG.fotoFilho}
                alt={CONFIG.filhoNome}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
              />
            </motion.div>

            {/* Blob decorativo */}
            <div className="absolute top-6 left-0 w-14 h-14 rounded-full pointer-events-none" style={{ background: '#edd896', opacity: 0.38, zIndex: 0, filter: 'blur(6px)' }} />
            {/* Ponto dourado decorativo */}
            <div className="absolute bottom-16 left-8 w-3 h-3 rounded-full pointer-events-none" style={{ background: '#946e3d', opacity: 0.22, zIndex: 1 }} />
          </motion.div>

          {/* Text column — desktop: alinhado ao centro vertical, max-w-xl */}
          <motion.div
            className="flex flex-col justify-center max-w-xl"
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.18 }}
          >
            <h2 className="font-serif text-5xl xl:text-6xl uppercase leading-[0.92] mb-7" style={{ color: '#565455' }}>
              VOCÊ NÃO{" "}
              <span style={{ color: '#946e3d' }}>PRECISA</span><br />
              LIDAR SOZINHO
            </h2>

            <div className="space-y-4 mb-10">
              <p className="text-base leading-relaxed" style={{ color: '#565455', fontFamily: 'var(--font-sans)' }}>
                Meu filho {CONFIG.filhoNome} tem TEA. Vivi na pele o que você enfrenta: as noites sem dormir, a seletividade que aperta o coração, a busca incessante por respostas.
              </p>
              <p className="text-base leading-relaxed" style={{ color: '#565455', fontFamily: 'var(--font-sans)' }}>
                Foi essa experiência que transformou minha prática como nutricionista. Hoje, atendo famílias com o mesmo cuidado que gostaria de ter recebido — com empatia, ciência e olhar individualizado.
              </p>
            </div>

            {/* Elegant CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.38 }}
            >
              <a
                href={CONFIG.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-4"
              >
                <span
                  className="relative overflow-hidden inline-flex items-center gap-3 px-7 py-4 text-white font-semibold text-sm uppercase rounded-full transition-all duration-500 group-hover:shadow-lg"
                  style={{
                    background: 'linear-gradient(135deg, #946e3d 0%, #b8894f 50%, #946e3d 100%)',
                    boxShadow: '0 4px 20px rgba(148,110,61,0.35), inset 0 1px 0 rgba(255,255,255,0.15)',
                    fontFamily: 'var(--font-sans)',
                    letterSpacing: '0.15em',
                  }}
                >
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%)' }} />
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0, opacity: 0.9 }}>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Quero esse apoio
                </span>
                <span
                  className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 group-hover:translate-x-1"
                  style={{ background: 'rgba(148,110,61,0.1)', border: '1.5px solid rgba(148,110,61,0.25)', color: '#946e3d' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </a>
              <p className="mt-4 text-xs" style={{ color: 'rgba(86,84,85,0.45)', fontFamily: 'var(--font-sans)' }}>
                Resposta em até 24h · Atendimento online
              </p>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
