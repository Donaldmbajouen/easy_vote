"use client"

import { useRef, useEffect } from "react"
import { Lock, Zap, ShieldCheck, BadgeCheck } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

// ─── Payment method logo badges ───────────────────────────────────────────────

function Visa() {
  return (
    <div className="flex h-10 items-center rounded-xl px-4 shadow-sm" style={{ background: "#1A1F71" }}>
      <span style={{ fontFamily: "serif", fontStyle: "italic", fontWeight: 700, fontSize: 15, letterSpacing: "0.12em", color: "#fff" }}>
        VISA
      </span>
    </div>
  )
}

function Mastercard() {
  return (
    <div className="flex h-10 items-center rounded-xl border border-border bg-white px-3 shadow-sm">
      <div className="relative flex items-center" style={{ width: 38 }}>
        <div className="h-6 w-6 rounded-full" style={{ background: "#EB001B", opacity: 0.95 }} />
        <div className="absolute left-3.5 h-6 w-6 rounded-full" style={{ background: "#F79E1B", opacity: 0.9 }} />
      </div>
    </div>
  )
}

function OrangeMoney() {
  return (
    <div className="flex h-10 items-center gap-1 rounded-xl px-3 shadow-sm" style={{ background: "#FF6600" }}>
      <span style={{ fontSize: 11, fontWeight: 800, color: "#fff", lineHeight: 1 }}>Orange</span>
      <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.85)", lineHeight: 1 }}>Money</span>
    </div>
  )
}

function MTN() {
  return (
    <div className="flex h-10 items-center rounded-xl px-3.5 shadow-sm" style={{ background: "#FFCC00" }}>
      <span style={{ fontSize: 12, fontWeight: 900, color: "#1C1C1C", letterSpacing: "0.04em" }}>MTN</span>
    </div>
  )
}

function Wave() {
  return (
    <div className="flex h-10 items-center rounded-xl px-3.5 shadow-sm" style={{ background: "linear-gradient(135deg, #1DC8FF 0%, #0B8FC4 100%)" }}>
      <span style={{ fontSize: 12, fontWeight: 800, color: "#fff", letterSpacing: "0.04em" }}>Wave</span>
    </div>
  )
}

function Moov() {
  return (
    <div className="flex h-10 items-center rounded-xl px-3.5 shadow-sm" style={{ background: "linear-gradient(135deg, #0072CE 0%, #00AAFF 100%)" }}>
      <span style={{ fontSize: 12, fontWeight: 800, color: "#fff" }}>Moov</span>
    </div>
  )
}

function MoreLogos() {
  return (
    <div className="flex h-10 items-center rounded-xl border border-dashed border-border bg-secondary/60 px-3 text-xs font-semibold text-muted-foreground">
      + d'autres
    </div>
  )
}

// ─── Feature cards data ───────────────────────────────────────────────────────

const features = [
  {
    icon: ShieldCheck,
    title: "Sécurité bancaire",
    description: "Chiffrement SSL 256 bits, conformité PCI-DSS sur chaque transaction.",
    color: "hsl(142 76% 36%)",
    bgClass: "bg-primary/8",
    textClass: "text-primary",
    borderClass: "border-primary/20",
  },
  {
    icon: Zap,
    title: "Retraits rapides",
    description: "Versement vers votre compte bancaire ou Mobile Money sous 24h.",
    color: "hsl(215 80% 55%)",
    bgClass: "bg-blue-500/8",
    textClass: "text-blue-500",
    borderClass: "border-blue-500/20",
  },
  {
    icon: BadgeCheck,
    title: "Engagement zéro",
    description: "Pas d'abonnement, pas de frais de mise en service. Aucun engagement.",
    color: "hsl(142 71% 45%)",
    bgClass: "bg-primary/8",
    textClass: "text-primary",
    borderClass: "border-primary/20",
  },
] as const

// ─── Component ────────────────────────────────────────────────────────────────

export function Payments() {
  const sectionRef   = useRef<HTMLElement>(null)
  const countRef     = useRef<HTMLSpanElement>(null)
  const logosRef     = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      // Header entrance
      gsap.fromTo(
        el.querySelectorAll("[data-payheader]"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" } }
      )

      // Image slide from left
      gsap.fromTo(
        el.querySelector("[data-payimage]"),
        { opacity: 0, x: -50, scale: 0.96 },
        { opacity: 1, x: 0, scale: 1, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el.querySelector("[data-payimage]"), start: "top 80%" } }
      )

      // Commission % count-up animation
      gsap.fromTo(
        countRef.current,
        { innerText: 0 },
        {
          innerText: 15,
          duration: 1.2,
          ease: "power2.out",
          snap: { innerText: 1 },
          scrollTrigger: { trigger: el.querySelector("[data-commission]"), start: "top 80%" },
        }
      )

      // Logo badges stagger
      if (logosRef.current) {
        gsap.fromTo(
          logosRef.current.children,
          { opacity: 0, y: 12, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.07, ease: "back.out(1.5)",
            scrollTrigger: { trigger: logosRef.current, start: "top 82%" } }
        )
      }

      // Feature cards
      gsap.fromTo(
        el.querySelectorAll("[data-paycard]"),
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: el.querySelector("[data-paygrid]"), start: "top 80%" } }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="tarifs" className="relative overflow-hidden bg-background py-24 lg:py-32">
      {/* Subtle background tint */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-blue-500/[0.02]" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">

        {/* Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span data-payheader className="text-sm font-semibold uppercase tracking-wider text-primary">
            Paiements
          </span>
          <h2 data-payheader className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">Une seule commission de 15 %, c'est tout</span>
          </h2>
          <p data-payheader className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Pas de frais de création, pas d'abonnement. Nous prenons uniquement 15 % sur les votes collectés.
          </p>
        </div>

        <div className="flex flex-col items-start gap-12 lg:flex-row lg:gap-16">

          {/* ── Left : image + payment logos ─────────────────────────────────── */}
          <div data-payimage className="w-full lg:w-[420px] lg:flex-shrink-0">

            {/* Phone image */}
            <div className="relative overflow-hidden rounded-2xl border border-border shadow-2xl shadow-foreground/8">
              <img
                src="/images/mobile-payment.jpg"
                alt="Paiement mobile sécurisé sur Votarea"
                width={500}
                height={420}
                className="w-full object-cover"
                style={{ height: 340 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card/70 via-transparent to-transparent" />
              {/* SSL floating badge */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-xl border border-primary/20 bg-card/90 px-4 py-3 shadow-lg backdrop-blur-md">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Lock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-card-foreground">Paiements sécurisés</p>
                  <p className="text-xs text-muted-foreground">Chiffrement SSL 256 bits</p>
                </div>
                <div className="ml-auto flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                  <span className="text-[10px] font-bold text-primary">LIVE</span>
                </div>
              </div>
            </div>

            {/* Payment method logos */}
            <div className="mt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Méthodes de paiement acceptées
              </p>
              <div ref={logosRef} className="flex flex-wrap gap-2">
                <Visa />
                <Mastercard />
                <OrangeMoney />
                <MTN />
                <Wave />
                <Moov />
                <MoreLogos />
              </div>
            </div>
          </div>

          {/* ── Right : commission highlight + feature cards ──────────────────── */}
          <div className="flex-1 min-w-0">

            {/* Commission highlight */}
            <div
              data-commission
              className="relative mb-8 overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-7"
            >
              <div className="flex items-end gap-1.5">
                <span
                  ref={countRef}
                  className="font-display text-7xl font-extrabold leading-none text-primary"
                >
                  15
                </span>
                <span className="mb-4 font-display text-4xl font-bold text-primary">%</span>
              </div>
              <p className="mt-2 font-display text-lg font-semibold text-foreground">
                Commission sur les votes payants
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Rien d'autre. Pas de frais fixes, pas d'abonnement, pas de surprise.
              </p>

              {/* Example */}
              <div className="mt-5 grid grid-cols-3 divide-x divide-border overflow-hidden rounded-xl border border-border bg-background/70">
                {[
                  { label: "Total collecté", value: "500 000 F" },
                  { label: "Notre commission", value: "75 000 F" },
                  { label: "Vous recevez", value: "425 000 F", highlight: true },
                ].map((item) => (
                  <div key={item.label} className="px-3 py-3 text-center">
                    <p className={`font-display text-sm font-bold ${item.highlight ? "text-primary" : "text-foreground"}`}>
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-[10px] leading-tight text-muted-foreground">{item.label}</p>
                  </div>
                ))}
              </div>

              {/* Glow */}
              <div className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-primary/15 blur-2xl" />
            </div>

            {/* Feature cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3" data-paygrid>
              {features.map((feature) => (
                <div
                  data-paycard
                  key={feature.title}
                  className={`group relative overflow-hidden rounded-2xl border bg-card p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${feature.borderClass}`}
                >
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 ${feature.bgClass}`}
                  >
                    <feature.icon className={`h-5 w-5 ${feature.textClass}`} />
                  </div>
                  <h3 className="font-display text-sm font-bold text-card-foreground">{feature.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{feature.description}</p>

                  {/* Hover glow */}
                  <div
                    className="pointer-events-none absolute -right-4 -bottom-4 h-20 w-20 rounded-full blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ backgroundColor: `${feature.color}20` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
