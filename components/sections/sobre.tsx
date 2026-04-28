"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"

const credenciais = [
  { label: "13 anos de experiência em nutrição clínica funcional" },
  { label: "Mãe atípica — mãe do Frederico (TEA)" },
  { label: "Pós-graduada em TEA, TDAH e Seletividade Alimentar" },
  { label: "Formada na 1ª turma da 1ª pós do Brasil na área" },
  { label: "Mentoria internacional — Portugal" },
  { label: "Academia Nutrição e Autismo" },
]

export function Sobre() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden"
      style={{
        background: "#f4efec",
        paddingTop: "clamp(48px, 7vw, 120px)",
        paddingBottom: "clamp(48px, 7vw, 120px)",
        borderTop: "1px solid rgba(148,110,61,0.15)",
      }}
    >
      {/* Watermark — visible only sm+ */}
      <div className="absolute inset-0 flex items-center justify-end pointer-events-none overflow-hidden pr-4 lg:pr-8">
        <span
          className="hidden sm:block font-serif font-bold select-none"
          style={{ fontSize: "clamp(4.5rem,15vw,13rem)", color: "rgba(148,110,61,0.045)", lineHeight: 1 }}
        >
          JOICE
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 relative z-10">

        {/* ── Section label ── */}
        <motion.div
          className="flex items-center gap-3 mb-8 sm:mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="w-8 h-px" style={{ background: "#946e3d" }} />
          <span
            className="text-[10px] font-bold tracking-[0.32em] uppercase"
            style={{ color: "#946e3d", fontFamily: "var(--font-sans)" }}
          >
            Quem está por trás
          </span>
        </motion.div>

        {/* ══════════════════════════════════════
            MOBILE LAYOUT  (< lg)
        ══════════════════════════════════════ */}
        <div className="lg:hidden flex flex-col items-center gap-0">

          {/* ── 1. PHOTO CARD ── */}
          <motion.div
            className="w-full flex flex-col items-center mb-7"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            {/* Outer glow ring */}
            <div
              className="relative"
              style={{
                padding: "3px",
                borderRadius: "28px",
                background: "linear-gradient(145deg, rgba(148,110,61,0.35) 0%, rgba(237,216,150,0.2) 50%, rgba(148,110,61,0.12) 100%)",
                boxShadow: "0 12px 40px rgba(148,110,61,0.15), 0 2px 8px rgba(0,0,0,0.06)",
              }}
            >
              <div
                className="overflow-hidden"
                style={{
                  width: "min(260px, 68vw)",
                  aspectRatio: "3/4",
                  borderRadius: "26px",
                  background: "#f4efec",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CONFIG.fotoPessoal}
                  alt={CONFIG.nome}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top center",
                    display: "block",
                  }}
                />
              </div>

              {/* Experience badge */}
              <motion.div
                className="absolute -bottom-3 -right-3 rounded-2xl px-3 py-2 flex flex-col items-center"
                style={{
                  background: "white",
                  boxShadow: "0 4px 16px rgba(148,110,61,0.18)",
                  border: "1px solid rgba(148,110,61,0.14)",
                  minWidth: 48,
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45 }}
              >
                <p className="text-sm font-bold leading-none" style={{ color: "#946e3d", fontFamily: "var(--font-sans)" }}>13+</p>
                <p className="text-[10px] leading-tight mt-0.5 whitespace-nowrap" style={{ color: "#565455", opacity: 0.5, fontFamily: "var(--font-sans)" }}>anos</p>
              </motion.div>
            </div>

            {/* CRN tag below photo */}
            <span
              className="mt-5 text-[10px] font-medium tracking-widest uppercase"
              style={{ color: "rgba(148,110,61,0.5)", fontFamily: "var(--font-sans)" }}
            >
              {CONFIG.crn}
            </span>
          </motion.div>

          {/* ── 2. NAME + TITLE ── */}
          <motion.div
            className="w-full text-center mb-6"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2
              className="font-serif text-[2.15rem] leading-[0.92] uppercase mb-2"
              style={{ color: "#565455" }}
            >
              {CONFIG.nome.split(" ")[0]}{" "}
              <span style={{ color: "#946e3d" }}>
                {CONFIG.nome.split(" ").slice(1).join(" ")}
              </span>
            </h2>
            <p
              className="text-[10px] font-bold tracking-[0.3em] uppercase"
              style={{ color: "#565455", opacity: 0.38, fontFamily: "var(--font-sans)" }}
            >
              {CONFIG.profissao}
            </p>
          </motion.div>

          {/* ── 3. HOOK CARD ── */}
          <motion.div
            className="w-full rounded-2xl p-5 mb-6"
            style={{
              background: "white",
              boxShadow: "0 2px 16px rgba(148,110,61,0.08)",
              border: "1px solid rgba(148,110,61,0.1)",
            }}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            {/* Accent bar */}
            <div className="w-8 h-0.5 rounded-full mb-4" style={{ background: "linear-gradient(to right, #946e3d, #edd896)" }} />
            <p
              className="text-[15px] leading-relaxed mb-3"
              style={{ color: "#565455", fontFamily: "var(--font-sans)" }}
            >
              Sou nutricionista clínica funcional com 13 anos de experiência e
              especialização em crianças, adolescentes e adultos com TEA e TDAH. Mas mais do que
              especialista, sou mãe atípica — mãe do Frederico.
            </p>
            <p
              className="text-[15px] leading-relaxed"
              style={{ color: "#565455", fontFamily: "var(--font-sans)" }}
            >
              Foi ao viver na pele os desafios de uma família atípica que minha prática foi
              completamente transformada. Hoje, ofereço um atendimento que vai além da ciência: é
              acolhedor, humano e profundamente empático.
            </p>
          </motion.div>

          {/* ── 4. CREDENTIALS PILLS ── */}
          <motion.div
            className="w-full mb-7"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.22 }}
          >
            <p
              className="text-[10px] font-bold tracking-[0.28em] uppercase mb-3"
              style={{ color: "#946e3d", opacity: 0.65, fontFamily: "var(--font-sans)" }}
            >
              Formação &amp; Experiência
            </p>
            <div className="flex flex-col gap-2">
              {credenciais.map((c, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl"
                  style={{
                    background: "white",
                    border: "1px solid rgba(148,110,61,0.1)",
                    boxShadow: "0 1px 6px rgba(148,110,61,0.06)",
                  }}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.06 * i }}
                >
                  <span
                    className="flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center text-[9px]"
                    style={{ background: "rgba(237,216,150,0.25)", color: "#946e3d" }}
                  >
                    ◆
                  </span>
                  <span
                    className="text-[13px] leading-snug"
                    style={{ color: "#565455", fontFamily: "var(--font-sans)", opacity: 0.85 }}
                  >
                    {c.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── 5. INSTAGRAM PILL ── */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="w-full"
          >
            <a
              href={CONFIG.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Siga no Instagram"
              className="group flex items-center justify-center gap-2.5 w-full rounded-full transition-all duration-200 active:scale-[0.98] hover:shadow-md"
              style={{
                minHeight: 48,
                padding: "12px 20px",
                background: "white",
                border: "1.5px solid rgba(148,110,61,0.22)",
                boxShadow: "0 2px 12px rgba(148,110,61,0.08)",
                color: "#946e3d",
                fontFamily: "var(--font-sans)",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(237,216,150,0.18)")}
              onMouseLeave={e => (e.currentTarget.style.background = "white")}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
              <span className="text-sm font-semibold tracking-wide">{CONFIG.instagram}</span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </motion.div>
        </div>

        {/* ══════════════════════════════════════
            DESKTOP LAYOUT  (lg+)
        ══════════════════════════════════════ */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16 items-center">

          {/* ── Photo column (5/12) ── */}
          <motion.div
            className="lg:col-span-5 flex flex-col items-start"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Glow ring around photo */}
            <div
              className="relative w-full"
              style={{
                padding: "3px",
                borderRadius: "24px",
                background: "linear-gradient(145deg, rgba(148,110,61,0.35) 0%, rgba(237,216,150,0.2) 50%, rgba(148,110,61,0.12) 100%)",
                boxShadow: "0 20px 60px rgba(148,110,61,0.16), 0 4px 16px rgba(0,0,0,0.06)",
                maxWidth: 380,
              }}
            >
              <div
                className="relative overflow-hidden w-full"
                style={{
                  aspectRatio: "3/4",
                  borderRadius: "22px",
                  background: "#f4efec",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CONFIG.fotoPessoal}
                  alt={CONFIG.nome}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", display: "block" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(148,110,61,0.18) 0%, transparent 55%)" }} />
              </div>

              {/* Experience badge */}
              <motion.div
                className="absolute -bottom-4 -right-4 rounded-2xl px-4 py-3 flex flex-col items-center"
                style={{
                  background: "white",
                  boxShadow: "0 8px 28px rgba(148,110,61,0.2)",
                  border: "1px solid rgba(148,110,61,0.14)",
                  minWidth: 60,
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45 }}
              >
                <p className="text-base font-bold leading-none" style={{ color: "#946e3d", fontFamily: "var(--font-sans)" }}>13+</p>
                <p className="text-[10px] leading-tight mt-1 whitespace-nowrap" style={{ color: "#565455", opacity: 0.5, fontFamily: "var(--font-sans)" }}>anos</p>
              </motion.div>

              {/* Corner accent */}
              <div
                className="absolute -bottom-3 -left-3 w-14 h-14 pointer-events-none"
                style={{
                  border: "2px solid rgba(148,110,61,0.2)",
                  borderRadius: "0 0 0 14px",
                  borderTop: "none",
                  borderRight: "none",
                }}
              />
            </div>

            {/* CRN tag below photo */}
            <span
              className="mt-6 text-[10px] font-medium tracking-widest uppercase"
              style={{ color: "rgba(148,110,61,0.5)", fontFamily: "var(--font-sans)" }}
            >
              {CONFIG.crn}
            </span>
          </motion.div>

          {/* ── Text column (7/12) ── */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {/* Name block */}
            <div className="mb-7">
              <h2 className="font-serif text-5xl xl:text-6xl uppercase leading-[0.93] mb-3" style={{ color: "#565455" }}>
                {CONFIG.nome.split(" ")[0]}<br />
                <span style={{ color: "#946e3d" }}>{CONFIG.nome.split(" ").slice(1).join(" ")}</span>
              </h2>
              <p className="text-xs font-bold tracking-widest uppercase" style={{ color: "#565455", opacity: 0.4, fontFamily: "var(--font-sans)" }}>
                {CONFIG.profissao}
              </p>
            </div>

            {/* Hook text */}
            <div
              className="rounded-2xl p-6 mb-7"
              style={{
                background: "white",
                boxShadow: "0 2px 20px rgba(148,110,61,0.07)",
                border: "1px solid rgba(148,110,61,0.1)",
              }}
            >
              <div className="w-8 h-0.5 rounded-full mb-4" style={{ background: "linear-gradient(to right, #946e3d, #edd896)" }} />
              <div className="space-y-3">
                <p className="text-[15px] leading-relaxed" style={{ color: "#565455", fontFamily: "var(--font-sans)" }}>
                  Sou nutricionista clínica funcional com 13 anos de experiência e especialização em crianças, adolescentes e adultos com TEA e TDAH. Mas mais do que especialista, sou mãe atípica — mãe do Frederico.
                </p>
                <p className="text-[15px] leading-relaxed" style={{ color: "#565455", fontFamily: "var(--font-sans)" }}>
                  Foi ao viver na pele os desafios de uma família atípica que minha prática foi completamente transformada. Hoje, ofereço um atendimento que vai além da ciência: é acolhedor, humano e profundamente empático.
                </p>
              </div>
            </div>

            {/* Credentials grid 2×3 */}
            <div className="mb-7">
              <p className="text-[10px] font-bold tracking-[0.28em] uppercase mb-4" style={{ color: "#946e3d", opacity: 0.7, fontFamily: "var(--font-sans)" }}>
                Formação &amp; Experiência
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {credenciais.map((c, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-2.5 px-4 py-3 rounded-xl"
                    style={{
                      background: "white",
                      border: "1px solid rgba(148,110,61,0.1)",
                      boxShadow: "0 1px 6px rgba(148,110,61,0.06)",
                    }}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <span
                      className="flex-shrink-0 w-5 h-5 rounded-md flex items-center justify-center text-[8px] mt-0.5"
                      style={{ background: "rgba(237,216,150,0.28)", color: "#946e3d" }}
                    >
                      ◆
                    </span>
                    <span className="text-[12.5px] leading-snug" style={{ color: "#565455", fontFamily: "var(--font-sans)", opacity: 0.85 }}>{c.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Desktop Instagram pill */}
            <div>
              <a
                href={CONFIG.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Siga no Instagram"
                className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full transition-all duration-200 active:scale-[0.98] hover:shadow-md"
                style={{
                  minHeight: 44,
                  background: "white",
                  border: "1.5px solid rgba(148,110,61,0.22)",
                  boxShadow: "0 2px 12px rgba(148,110,61,0.08)",
                  color: "#946e3d",
                  fontFamily: "var(--font-sans)",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(237,216,150,0.18)")}
                onMouseLeave={e => (e.currentTarget.style.background = "white")}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
                <span className="text-sm font-semibold tracking-wide">{CONFIG.instagram}</span>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
