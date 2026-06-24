"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { organizerRegisterUrl } from "@/lib/organizer-app-url"
import { ArrowRight, Play, TrendingUp, Users, Trophy, CheckCircle2 } from "lucide-react"
import gsap from "gsap"
import { useI18n } from "@/i18n/context"

// Pool de 6 candidats — les 4 en tête s'affichent, les rangs bougent vraiment
const POOL = [
  { id: "PN", name: "Princesse N.", avatar: "PN", votes: 2847, rate: 2.8 },
  { id: "DM", name: "Donald M.",   avatar: "DM", votes: 2750, rate: 4.5 },
  { id: "CA", name: "Chantal A.",  avatar: "CA", votes: 2134, rate: 2.0 },
  { id: "YO", name: "Yannick O.",  avatar: "YO", votes: 1892, rate: 5.2 },
  { id: "JR", name: "Junior P.",   avatar: "JR", votes: 1780, rate: 1.5 },
  { id: "AK", name: "Armel K.",    avatar: "AK", votes: 1567, rate: 3.8 },
]

const ROW_H  = 56  // hauteur px d'une rangée
const ROW_GAP = 12 // espace entre rangées

function HeroDashboard() {
  const topRow = [
    { name: "Princesse N.", i: "PN", bg: "#C084FC", pct: 82 },
    { name: "Donald M.",    i: "DM", bg: "#F59E0B", pct: 74 },
    { name: "Chantal B.",   i: "CB", bg: "#F472B6", pct: 67 },
    { name: "Armel K.",     i: "AK", bg: "#34D399", pct: 59 },
    { name: "Junior P.",    i: "JP", bg: "#60A5FA", pct: 46 },
  ]
  const featured = [
    { name: "Yannick O.",  i: "YO", bg: "#FB923C", pct: 46 },
    { name: "Paguiel A.",  i: "PA", bg: "#818CF8", pct: 24 },
  ]

  return (
    <div style={{ display: "flex", fontFamily: "'Inter','Poppins',sans-serif", background: "#fff", minHeight: 280, overflow: "hidden" }}>
      {/* Sidebar */}
      <div style={{ width: 86, background: "#0D1117", display: "flex", flexDirection: "column", alignItems: "center", padding: "14px 5px", gap: 5, flexShrink: 0 }}>
        {/* Logo Votarea */}
        <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 12, paddingLeft: 2 }}>
          <svg viewBox="80 175 520 460" width="20" height="20" style={{ flexShrink: 0 }}>
            <defs>
              <linearGradient id="hdbg1" x1="200" y1="220" x2="430" y2="610" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#19C95C"/><stop offset="0.55" stopColor="#0AA547"/><stop offset="1" stopColor="#017E33"/>
              </linearGradient>
              <linearGradient id="hdbg2" x1="380" y1="240" x2="470" y2="460" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#06913E"/><stop offset="1" stopColor="#017A33"/>
              </linearGradient>
            </defs>
            <path fill="url(#hdbg1)" d="M 120 224 Q 116 224 118 250 L 160 290 L 205 370 L 262 478 L 305 552 Q 330 596 362 602 Q 392 598 412 560 L 470 432 L 520 318 L 545 252 Q 556 232 540 234 Q 528 236 512 262 L 470 332 L 432 392 L 412 432 Q 405 448 396 432 L 360 372 L 300 290 L 262 232 Q 256 224 240 224 Z"/>
            <path fill="url(#hdbg2)" d="M 372 304 Q 358 306 360 322 Q 362 338 382 360 L 420 410 Q 438 432 452 410 L 520 300 L 556 240 Q 562 230 548 236 Q 540 240 524 262 L 468 340 Q 448 366 430 344 L 408 318 Q 392 302 372 304 Z"/>
            <circle cx="438" cy="243" r="44" fill="url(#hdbg2)"/>
          </svg>
          <span style={{ color: "#fff", fontSize: 9, fontWeight: 700, letterSpacing: "-0.3px" }}>Votarea</span>
        </div>
        {/* Nav items */}
        {[
          { label: "Actions",   active: false },
          { label: "Votants",   active: true  },
          { label: "Résultats", active: false },
          { label: "Concours",  active: false },
        ].map(item => (
          <div key={item.label} style={{
            width: "90%", padding: "5px 7px", borderRadius: 7,
            background: item.active ? "#0AA547" : "transparent",
            color: item.active ? "#fff" : "rgba(255,255,255,0.42)",
            fontSize: 8, fontWeight: 600,
          }}>{item.label}</div>
        ))}
        {/* Stat counters */}
        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 7, width: "100%", paddingLeft: 8 }}>
          {["82 %", "2 847", "47 %"].map((s, i) => (
            <div key={i} style={{ color: "#0AA547", fontSize: 9, fontWeight: 700 }}>▲ {s}</div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, minWidth: 0, padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#111" }}>Classement live</span>
          <div style={{ background: "#0AA547", color: "#fff", borderRadius: 20, padding: "3px 11px", fontSize: 10, fontWeight: 600 }}>
            Voter ▸
          </div>
        </div>

        {/* Top 5 row */}
        <div style={{ display: "flex", gap: 6, justifyContent: "space-between" }}>
          {topRow.map((c, idx) => (
            <div key={c.name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, flex: 1 }}>
              <div style={{ position: "relative" }}>
                <div style={{
                  width: 38, height: 38, borderRadius: "50%", background: c.bg,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontWeight: 700, fontSize: 11,
                  boxShadow: idx === 0 ? `0 0 0 2px #fff, 0 0 0 4px ${c.bg}55` : "none",
                }}>{c.i}</div>
                {idx === 0 && (
                  <div style={{ position: "absolute", bottom: -3, right: -4, width: 14, height: 14, borderRadius: "50%", background: "#FFB800", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 7, border: "1.5px solid #fff" }}>
                    ★
                  </div>
                )}
              </div>
              <span style={{ fontSize: 6.5, fontWeight: 600, color: "#444", textAlign: "center", lineHeight: 1.2, maxWidth: 48 }}>{c.name}</span>
              <div style={{ width: "90%", height: 3, background: "#E5E7EB", borderRadius: 3 }}>
                <div style={{ width: `${c.pct}%`, height: "100%", background: c.bg, borderRadius: 3 }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ height: 1, background: "#F3F4F6" }} />

        {/* Featured cards */}
        <div style={{ display: "flex", gap: 10 }}>
          {featured.map(c => (
            <div key={c.name} style={{
              flex: 1, border: "1px solid #E5E7EB", borderRadius: 10,
              padding: "10px 12px", display: "flex", alignItems: "center", gap: 10,
              background: "#FAFAFA",
            }}>
              <div style={{
                width: 42, height: 42, borderRadius: "50%", background: c.bg, flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontWeight: 700, fontSize: 13,
              }}>{c.i}</div>
              <div>
                <p style={{ margin: 0, fontSize: 8, color: "#9CA3AF", fontWeight: 500 }}>Votes</p>
                <p style={{ margin: 0, fontSize: 7.5, color: "#6B7280" }}>{c.name}</p>
                <p style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111", lineHeight: 1.1 }}>{c.pct}&nbsp;%</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function LiveLeaderboard() {
  const { t, locale } = useI18n()
  const boardRef   = useRef<HTMLDivElement>(null)
  const tickRef    = useRef(0)
  const fmt = (n: number) => n.toLocaleString(locale === "fr" ? "fr-FR" : "en-US")

  type Row = typeof POOL[0] & { gain: number; surging: boolean }
  const [rows, setRows] = useState<Row[]>(
    POOL.map(c => ({ ...c, gain: 0, surging: false }))
  )

  // Entrée initiale
  useEffect(() => {
    const el = boardRef.current
    if (!el) return
    gsap.fromTo(el,
      { opacity: 0, y: 32, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: 0.9, ease: "power3.out" }
    )
  }, [])

  // Simulation temps réel : votes incrémentaux + surges aléatoires
  useEffect(() => {
    const interval = setInterval(() => {
      tickRef.current++
      const tick = tickRef.current
      setRows(prev => {
        const next = prev.map(c => {
          // Surge aléatoire toutes les ~5 ticks sur un candidat
          const isSurge = tick % 5 === 0 && Math.random() > 0.55
          const gain = isSurge
            ? Math.floor(Math.random() * 120 + 60)
            : Math.floor(Math.random() * c.rate * 1.8 + 1)
          return { ...c, votes: c.votes + gain, gain, surging: isSurge }
        })
        // Trier par votes → les positions changent vraiment
        return [...next].sort((a, b) => b.votes - a.votes)
      })
    }, 1800)
    return () => clearInterval(interval)
  }, [])

  // Afficher seulement le top 4
  const top4 = rows.slice(0, 4)
  const total = rows.reduce((s, r) => s + r.votes, 0)
  const listH = 4 * ROW_H + 3 * ROW_GAP

  return (
    <div ref={boardRef} className="relative rounded-2xl border border-border bg-card p-5 shadow-2xl shadow-primary/5">
      <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-accent/20 blur-sm" />

      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-accent" />
          <h3 className="font-display text-sm font-semibold text-card-foreground">{t("hero.liveRanking")}</h3>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          LIVE
        </span>
      </div>

      {/* Rangées avec position absolue → animation CSS smooth */}
      <div className="relative" style={{ height: listH }}>
        {top4.map((c, rank) => (
          <div
            key={c.id}
            className="absolute left-0 right-0"
            style={{
              top: rank * (ROW_H + ROW_GAP),
              height: ROW_H,
              transition: "top 0.55s cubic-bezier(0.4,0,0.2,1)",
            }}
          >
            <div className={`flex h-full items-center gap-3 rounded-xl px-4 transition-colors duration-300 ${
              c.surging
                ? "bg-primary/10 ring-1 ring-primary/30"
                : rank === 0
                  ? "bg-accent/10 ring-1 ring-accent/20"
                  : "bg-secondary/60"
            }`}>
              {/* Rang */}
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                rank === 0 ? "bg-accent text-accent-foreground" : "bg-foreground/10 text-foreground"
              }`}>
                {rank + 1}
              </span>

              {/* Avatar */}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary ring-2 ring-primary/10">
                {c.avatar}
              </div>

              {/* Nom */}
              <span className="flex-1 truncate text-sm font-medium text-card-foreground">{c.name}</span>

              {/* Gain + compteur */}
              <div className="flex shrink-0 items-center gap-1.5">
                {c.gain > 0 && (
                  <span className={`text-xs font-bold tabular-nums ${c.surging ? "text-accent" : "text-primary"}`}>
                    +{c.gain}
                  </span>
                )}
                <TrendingUp className={`h-3.5 w-3.5 transition-colors duration-300 ${c.surging ? "text-accent" : "text-primary"}`} />
                <span className="min-w-[3.5rem] text-right font-display text-sm font-bold tabular-nums text-card-foreground">
                  {fmt(c.votes)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="mt-4 flex items-center justify-between rounded-xl bg-primary/5 px-4 py-3">
        <span className="text-xs font-medium text-muted-foreground">Total votes</span>
        <span className="font-display text-lg font-bold tabular-nums text-primary">{fmt(total)}</span>
      </div>
    </div>
  )
}

export function Hero() {
  const { t } = useI18n()
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })

    if (badgeRef.current) {
      tl.fromTo(badgeRef.current, { opacity: 0, y: 20, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.5)" })
    }
    if (textRef.current) {
      const els = textRef.current.querySelectorAll("[data-hero]")
      tl.fromTo(els, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" }, "-=0.2")
    }
    if (imageRef.current) {
      tl.fromTo(imageRef.current, { opacity: 0, scale: 0.92, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.5")
    }
  }, [])

  // Floating particles effect
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const particles = el.querySelectorAll("[data-particle]")
    particles.forEach((p, i) => {
      gsap.to(p, {
        y: "random(-20, 20)",
        x: "random(-15, 15)",
        duration: "random(3, 5)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.5,
      })
    })
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-background pb-20 pt-16 lg:pb-32 lg:pt-24">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div data-particle className="absolute right-[10%] top-[15%] h-3 w-3 rounded-full bg-primary/20" />
        <div data-particle className="absolute left-[15%] top-[30%] h-2 w-2 rounded-full bg-accent/30" />
        <div data-particle className="absolute right-[25%] bottom-[25%] h-4 w-4 rounded-full bg-primary/10" />
        <div data-particle className="absolute left-[8%] bottom-[20%] h-2.5 w-2.5 rounded-full bg-accent/20" />
        <div data-particle className="absolute right-[40%] top-[10%] h-2 w-2 rounded-full bg-primary/15" />
        <div className="absolute -right-1/4 -top-1/4 h-[700px] w-[700px] rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="absolute -bottom-1/4 -left-1/4 h-[600px] w-[600px] rounded-full bg-accent/[0.04] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Left content */}
          <div ref={textRef} className="flex-1 text-center lg:text-left">
            <div ref={badgeRef} className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 shadow-sm">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-xs font-semibold text-primary">
                {t("hero.badge")}
              </span>
            </div>

            <h1 data-hero className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl">
              <span className="text-balance">
                {t("hero.titlePrefix")}
                <span className="relative inline-block">
                  <span className="relative z-10 text-primary">{t("hero.titleHighlight")}</span>
                  <span className="absolute -bottom-1 left-0 z-0 h-3 w-full bg-primary/10 rounded" />
                </span>
                {t("hero.titleSuffix")}
              </span>
            </h1>

            <p data-hero className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground lg:mx-0">
              {t("hero.subtitle")}
            </p>

            <div data-hero className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
              <Button asChild size="lg" className="group relative bg-primary text-primary-foreground shadow-xl shadow-primary/25 transition-all duration-300 hover:bg-primary/90 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5">
                <a href={organizerRegisterUrl()} className="relative z-10 flex items-center">
                  {t("hero.ctaPrimary")}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="group border-border text-foreground transition-all duration-300 hover:bg-secondary hover:border-primary/30">
                <Play className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                {t("hero.ctaSecondary")}
              </Button>
            </div>

            {/* Trust badges — 1 ligne sur mobile (3 colonnes), flex sur desktop */}
            <div data-hero className="mt-8 grid grid-cols-3 gap-x-2 text-muted-foreground lg:mt-10 lg:flex lg:flex-wrap lg:items-center lg:justify-start lg:gap-4">
              {(["hero.trust1", "hero.trust2", "hero.trust3"] as const).map((key) => (
                <span key={key} className="flex flex-col items-center gap-1 text-center lg:flex-row lg:items-center lg:gap-1.5 lg:text-left">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-primary" />
                  <span className="text-[10px] leading-tight sm:text-xs lg:text-sm">{t(key)}</span>
                </span>
              ))}
            </div>

            {/* Stats — 1 ligne sur mobile (3 colonnes séparées), flex sur desktop */}
            <div data-hero className="mt-6 grid grid-cols-3 divide-x divide-border lg:mt-10 lg:flex lg:divide-x-0 lg:items-center lg:justify-start lg:gap-10">
              {[
                { label: t("hero.statContests"), value: "500+" },
                { label: t("hero.statVotes"), value: "2M+" },
                { label: t("hero.statOrganizers"), value: "1 200+" },
              ].map((stat) => (
                <div key={stat.label} className="px-2 text-center first:pl-0 last:pr-0 lg:px-0 lg:text-left">
                  <p className="font-display text-2xl font-bold text-foreground sm:text-3xl">{stat.value}</p>
                  <p className="text-[10px] leading-tight text-muted-foreground sm:text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: dashboard image + floating leaderboard */}
          <div ref={imageRef} className="relative w-full max-w-md flex-shrink-0 pb-32 lg:max-w-lg lg:pb-40">
            {/* Dashboard inline — no external image */}
            <div className="relative overflow-hidden rounded-2xl border border-border shadow-2xl shadow-foreground/5">
              <HeroDashboard />
            </div>

            {/* Leaderboard — toujours superposé, déborde sur le bas */}
            <div className="absolute -bottom-8 -left-6 right-6 lg:-bottom-12 lg:-left-12 lg:right-8">
              <LiveLeaderboard />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
