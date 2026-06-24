"use client"

import { useRef, useEffect, useState, useCallback } from "react"
import {
  Infinity as InfinityIcon,
  Palette,
  BarChart3,
  LineChart,
  FileDown,
  Timer,
  Wallet,
  UserCog,
  ShieldCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  Lock,
  Sparkles,
  ZoomIn,
  X,
  type LucideIcon,
} from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import competitionImg from "@/assets/mockup/competition.png"
import dashboardImg    from "@/assets/mockup/dashboard.png"
import financeImg      from "@/assets/mockup/finance.png"
import importcsvImg    from "@/assets/mockup/importcsv.png"
import liveImg         from "@/assets/mockup/live.png"
import tempReelImg     from "@/assets/mockup/temp_reel.png"
import verifieImg      from "@/assets/mockup/verifie.png"
import antiFraudeImg   from "@/assets/mockup/anti_fraude.png"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface Feature {
  key: string
  icon: LucideIcon
  title: string
  description: string
  imageSrc: string
  badge?: string
}

interface Category {
  key: string
  label: string
  categoryIcon: LucideIcon
  color: string
  textClass: string
  bgClass: string
  borderClass: string
  ringClass: string
  features: Feature[]
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const categories: Category[] = [
  {
    key: "gestion",
    label: "Gestion",
    categoryIcon: InfinityIcon,
    color: "hsl(142 76% 36%)",
    textClass: "text-primary",
    bgClass: "bg-primary/10",
    borderClass: "border-primary/40",
    ringClass: "ring-primary/30",
    features: [
      {
        key: "illimites",
        icon: InfinityIcon,
        title: "Compétitions illimitées",
        description: "Créez autant de compétitions que vous souhaitez, sans restriction ni surcharge de votre abonnement.",
        imageSrc: competitionImg,
      },
      {
        key: "design",
        icon: Palette,
        title: "Personnalisation du design",
        description: "Logo, couleurs, bannière : adaptez l'apparence à votre marque et vos événements en quelques clics.",
        imageSrc: competitionImg,
      },
    ],
  },
  {
    key: "realtime",
    label: "Temps réel",
    categoryIcon: BarChart3,
    color: "hsl(215 80% 55%)",
    textClass: "text-blue-500",
    bgClass: "bg-blue-500/10",
    borderClass: "border-blue-500/40",
    ringClass: "ring-blue-500/30",
    features: [
      {
        key: "classement",
        icon: BarChart3,
        title: "Classement en temps réel",
        description: "Les résultats se mettent à jour instantanément pour tous les votants, en toute transparence.",
        imageSrc: liveImg,
        badge: "LIVE",
      },
      {
        key: "analytics",
        icon: LineChart,
        title: "Dashboard analytics",
        description: "Suivez les performances de votre compétition avec des métriques détaillées et des graphiques en direct.",
        imageSrc: dashboardImg,
      },
      {
        key: "export",
        icon: FileDown,
        title: "Export des résultats",
        description: "Téléchargez vos résultats en Excel, PDF ou CSV à tout moment depuis votre espace organisateur.",
        imageSrc: importcsvImg,
      },
    ],
  },
  {
    key: "securite",
    label: "Sécurité",
    categoryIcon: ShieldCheck,
    color: "hsl(0 72% 55%)",
    textClass: "text-red-500",
    bgClass: "bg-red-500/10",
    borderClass: "border-red-500/40",
    ringClass: "ring-red-500/30",
    features: [
      {
        key: "cloture",
        icon: Timer,
        title: "Clôture automatique",
        description: "Planifiez la fin de la compétition et générez les rapports finaux de façon entièrement automatique.",
        imageSrc: tempReelImg,
      },
      {
        key: "paiements",
        icon: Wallet,
        title: "Gestion des paiements",
        description: "Gérez vos revenus, demandes de retrait et commissions de façon centralisée et transparente.",
        imageSrc: financeImg,
      },
      {
        key: "moderation",
        icon: UserCog,
        title: "Modération des candidats",
        description: "Validez, modifiez ou retirez des candidats avant ou pendant la compétition en toute simplicité.",
        imageSrc: verifieImg,
      },
      {
        key: "antifraude",
        icon: ShieldCheck,
        title: "Anti-fraude avancé",
        description: "Systèmes avancés de détection pour garantir l'intégrité et la fiabilité de chaque vote enregistré.",
        imageSrc: antiFraudeImg,
      },
    ],
  },
]

const allFeatures = categories.flatMap((cat) =>
  cat.features.map((f) => ({ ...f, category: cat }))
)

// Calcul d'offset circulaire : -1, 0, +1 pour prev/active/next
function circOff(i: number, activeIdx: number, total: number): number {
  const raw = i - activeIdx
  if (raw > total / 2) return raw - total
  if (raw < -total / 2) return raw + total
  return raw
}

// ─── Component ────────────────────────────────────────────────────────────────

export function Features() {
  const sectionRef = useRef<HTMLElement>(null)
  const descRef    = useRef<HTMLDivElement>(null)
  const glowRef    = useRef<HTMLDivElement>(null)

  const [activeKey,    setActiveKey]    = useState("illimites")
  const [openCategory, setOpenCategory] = useState("gestion")
  const [tilt,         setTilt]         = useState({ x: 0, y: 0 })
  const [isHovering,   setIsHovering]   = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const touchStartX                     = useRef(0)
  const lightboxRef                     = useRef<HTMLDivElement>(null)

  const activeFeature   = allFeatures.find((f) => f.key === activeKey) ?? allFeatures[0]
  const activeCat       = activeFeature.category
  const catFeatures     = activeCat.features
  const featureIdxInCat = catFeatures.findIndex((f) => f.key === activeKey)
  const globalIdx       = allFeatures.findIndex((f) => f.key === activeKey)

  // ── Entrance ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-header]"),
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%" } }
      )
      gsap.fromTo("[data-left-col]",  { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 78%" } })
      gsap.fromTo("[data-right-col]", { opacity: 0, x:  50 }, { opacity: 1, x: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 78%" } })
    }, el)
    return () => ctx.revert()
  }, [])

  // ── Description slide ─────────────────────────────────────────────────────
  useEffect(() => {
    const el = descRef.current
    if (!el) return
    gsap.fromTo(el, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" })
  }, [activeKey])

  // ── Background glow ───────────────────────────────────────────────────────
  useEffect(() => {
    const el = glowRef.current
    if (!el) return
    gsap.to(el, { backgroundColor: `${activeCat.color}12`, duration: 0.8, ease: "power2.inOut" })
  }, [activeCat.color])

  // ── 3D tilt ───────────────────────────────────────────────────────────────
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setTilt({
      x: ((e.clientY - rect.top)  / rect.height - 0.5) * -6,
      y: ((e.clientX - rect.left) / rect.width  - 0.5) *  6,
    })
  }, [])
  const handleMouseEnter = useCallback(() => setIsHovering(true), [])
  const handleMouseLeave = useCallback(() => { setTilt({ x: 0, y: 0 }); setIsHovering(false) }, [])

  // ── Lightbox open/close ───────────────────────────────────────────────────
  useEffect(() => {
    const el = lightboxRef.current
    if (!el) return
    if (lightboxOpen) {
      document.body.style.overflow = "hidden"
      gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "power2.out" })
      gsap.fromTo(
        el.querySelector("[data-lb-img]"),
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.32, ease: "back.out(1.4)" }
      )
    } else {
      document.body.style.overflow = ""
    }
  }, [lightboxOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!lightboxOpen) return
      if (e.key === "Escape") setLightboxOpen(false)
      if (e.key === "ArrowRight") setActiveKey((prev) => {
        const idx = allFeatures.findIndex((f) => f.key === prev)
        const next = allFeatures[(idx + 1) % allFeatures.length]
        setOpenCategory(next.category.key)
        return next.key
      })
      if (e.key === "ArrowLeft") setActiveKey((prev) => {
        const idx = allFeatures.findIndex((f) => f.key === prev)
        const next = allFeatures[(idx - 1 + allFeatures.length) % allFeatures.length]
        setOpenCategory(next.category.key)
        return next.key
      })
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [lightboxOpen])

  const goTo = useCallback((idx: number) => {
    const f = allFeatures[idx]
    if (!f) return
    setActiveKey(f.key)
    setOpenCategory(f.category.key)
  }, [])

  const selectFeature = useCallback((key: string, catKey: string) => {
    setActiveKey(key)
    setOpenCategory(catKey)
  }, [])

  // ── Slider partagé mobile + desktop ──────────────────────────────────────
  // Slide width = 82% du container, 9% peek de chaque côté
  // Prev  : left: calc(-73% - 12px)
  // Active: left: 9%
  // Next  : left: calc(91% + 12px)
  const slideLeft = (offset: number) => {
    if (offset === 0)  return "9%"
    if (offset === -1) return "calc(-73% - 12px)"
    return "calc(91% + 12px)"
  }

  const renderSlider = (isMobile: boolean) => {
    const h = isMobile ? 200 : 395
    return (
      <div
        className="relative overflow-hidden rounded-2xl"
        style={{ height: h }}
        onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchStartX.current
          if (Math.abs(dx) > 38) {
            goTo(dx < 0
              ? (globalIdx + 1) % allFeatures.length
              : (globalIdx - 1 + allFeatures.length) % allFeatures.length
            )
          }
        }}
      >
        {allFeatures.map((feature, i) => {
          const offset = circOff(i, globalIdx, allFeatures.length)
          if (Math.abs(offset) > 1) return null
          const isActive = offset === 0

          return (
            <div
              key={feature.key}
              className="absolute top-0 bottom-0 overflow-hidden rounded-xl"
              style={{
                width: "82%",
                left: slideLeft(offset),
                transition: "left 0.42s cubic-bezier(0.32,0.72,0,1), opacity 0.42s ease, filter 0.42s ease, transform 0.42s ease, box-shadow 0.42s ease",
                filter: isActive ? "none" : "blur(4px)",
                opacity: isActive ? 1 : 0.38,
                transform: isActive ? "scale(1)" : "scale(0.94)",
                cursor: "pointer",
                zIndex: isActive ? 10 : 5,
                boxShadow: isActive ? `0 16px 50px -12px ${activeCat.color}40` : "none",
              }}
              onClick={!isActive ? () => goTo(i) : () => setLightboxOpen(true)}
              onMouseMove={isActive && !isMobile ? handleMouseMove : undefined}
              onMouseEnter={isActive && !isMobile ? handleMouseEnter : undefined}
              onMouseLeave={isActive && !isMobile ? handleMouseLeave : undefined}
            >
              {/* macOS frame (desktop) ou carte simple (mobile) */}
              {!isMobile ? (
                <div
                  className={`flex h-full flex-col overflow-hidden border ${activeCat.borderClass} bg-card`}
                  style={{
                    transform: isActive ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` : "none",
                    transition: isActive
                      ? (isHovering ? "transform 0.1s ease" : "transform 0.6s ease")
                      : "none",
                    willChange: "transform",
                    borderRadius: "inherit",
                  }}
                >
                  {/* Title bar */}
                  <div className="flex flex-shrink-0 items-center gap-3 border-b border-border bg-secondary/80 px-4 py-2.5">
                    <div className="flex gap-1.5">
                      <div className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                      <div className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
                      <div className="h-3 w-3 rounded-full bg-[#28C840]" />
                    </div>
                    <div className="flex flex-1 items-center gap-1.5 rounded-md border border-border/50 bg-background/70 px-3 py-1">
                      <Lock className="h-2.5 w-2.5 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground">app.votarea.com</span>
                      {feature.badge && isActive && (
                        <span className="ml-auto flex items-center gap-1 text-[10px] font-bold text-blue-500">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500" />
                          {feature.badge}
                        </span>
                      )}
                    </div>
                  </div>
                  {/* Image */}
                  <div className="group/img relative flex-1 overflow-hidden bg-secondary/20">
                    <img src={feature.imageSrc} alt={feature.title} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.02]" draggable={false} />
                    {isActive && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover/img:bg-black/20">
                        <div className="flex scale-75 items-center gap-2 rounded-full bg-white/90 px-4 py-2 opacity-0 shadow-xl backdrop-blur-sm transition-all duration-300 group-hover/img:scale-100 group-hover/img:opacity-100">
                          <ZoomIn className="h-4 w-4 text-foreground" />
                          <span className="text-xs font-semibold text-foreground">Agrandir</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* Mobile: carte simple */
                <div
                  className={`relative h-full overflow-hidden border-2 bg-card ${isActive ? activeCat.borderClass : "border-border/30"}`}
                  style={{ borderRadius: "inherit" }}
                >
                  <img src={feature.imageSrc} alt={feature.title} className="h-full w-full object-contain bg-secondary/30" />
                  {isActive && (
                    <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 backdrop-blur-sm">
                      <ZoomIn className="h-3 w-3 text-white" />
                      <span className="text-[10px] font-semibold text-white">Voir</span>
                    </div>
                  )}
                  {feature.badge && isActive && (
                    <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-blue-500 px-2 py-0.5 text-[10px] font-bold text-white">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                      {feature.badge}
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}

        {/* Flèches de navigation */}
        <button
          onClick={() => goTo((globalIdx - 1 + allFeatures.length) % allFeatures.length)}
          className="absolute left-[10%] top-1/2 z-20 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-90"
          style={{ marginLeft: isMobile ? "-16px" : "-24px" }}
        >
          <ChevronLeft className="h-4 w-4 text-foreground" />
        </button>
        <button
          onClick={() => goTo((globalIdx + 1) % allFeatures.length)}
          className="absolute right-[10%] top-1/2 z-20 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-90"
          style={{ marginRight: isMobile ? "-16px" : "-24px" }}
        >
          <ChevronRight className="h-4 w-4 text-foreground" />
        </button>
      </div>
    )
  }

  // ── Description ───────────────────────────────────────────────────────────
  const renderDesc = () => (
    <div
      ref={descRef}
      className={`mt-5 rounded-2xl border-l-4 bg-card p-5 shadow-sm ring-1 ring-inset transition-all duration-500 ${activeCat.borderClass} ${activeCat.ringClass}`}
    >
      <div className="flex items-start gap-3">
        <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl ${activeCat.bgClass}`}>
          <activeFeature.icon className={`h-4 w-4 ${activeCat.textClass}`} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <h4 className="font-display text-sm font-bold text-foreground">{activeFeature.title}</h4>
            {activeFeature.badge && (
              <span className="flex items-center gap-1 rounded-full bg-blue-500/10 px-2 py-0.5 text-[10px] font-bold text-blue-500">
                <span className="h-1 w-1 animate-pulse rounded-full bg-blue-500" />
                {activeFeature.badge}
              </span>
            )}
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{activeFeature.description}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2 border-t border-border/50 pt-3">
        <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: activeCat.color }} />
        <span className={`text-xs font-semibold ${activeCat.textClass}`}>{activeCat.label}</span>
        <span className="mx-1 text-border">·</span>
        <span className="text-xs text-muted-foreground">{featureIdxInCat + 1} / {catFeatures.length} dans cette catégorie</span>
      </div>
      {/* Progress dots */}
      <div className="mt-3 flex items-center gap-1.5">
        {allFeatures.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="rounded-full transition-all duration-300"
            style={i === globalIdx
              ? { backgroundColor: activeCat.color, width: 20, height: 5 }
              : { backgroundColor: "hsl(var(--foreground) / 0.15)", width: 5, height: 5 }
            }
          />
        ))}
        <span className="ml-auto text-[10px] font-semibold tabular-nums text-muted-foreground">
          {globalIdx + 1} / {allFeatures.length}
        </span>
      </div>
    </div>
  )

  // ── Accordion ─────────────────────────────────────────────────────────────
  const renderAccordion = () => (
    <div className="flex flex-col gap-3">
      {categories.map((cat) => {
        const isOpen = openCategory === cat.key
        return (
          <div
            key={cat.key}
            className={`overflow-hidden rounded-2xl border bg-background transition-all duration-300 ${
              isOpen ? `${cat.borderClass} shadow-lg` : "border-border shadow-sm"
            }`}
          >
            <button
              onClick={() => setOpenCategory(isOpen ? "" : cat.key)}
              className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors duration-200 hover:bg-secondary/40"
            >
              <div className="flex items-center gap-3">
                <div className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 ${isOpen ? cat.bgClass : "bg-secondary"}`}>
                  <cat.categoryIcon className={`h-5 w-5 transition-all duration-300 ${isOpen ? `${cat.textClass} scale-110` : "text-muted-foreground"}`} />
                  {isOpen && <span className="absolute inset-0 animate-ping rounded-xl opacity-20" style={{ backgroundColor: cat.color }} />}
                </div>
                <div>
                  <h3 className={`font-display text-sm font-bold transition-colors duration-300 ${isOpen ? cat.textClass : "text-foreground"}`}>{cat.label}</h3>
                  <p className="text-xs text-muted-foreground">{cat.features.length} fonctionnalité{cat.features.length > 1 ? "s" : ""}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {isOpen && <span className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white" style={{ backgroundColor: cat.color }}>{cat.features.length}</span>}
                <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </div>
            </button>

            <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[500px]" : "max-h-0"}`}>
              <div className="border-t border-border px-3 pb-3 pt-2">
                {cat.features.map((feature, i) => {
                  const isActive = activeKey === feature.key
                  return (
                    <button
                      key={feature.key}
                      onClick={() => selectFeature(feature.key, cat.key)}
                      className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-all duration-200 ${
                        isActive ? `${cat.bgClass} shadow-sm` : "hover:bg-secondary/60 hover:translate-x-0.5"
                      }`}
                      style={{ transitionDelay: isOpen ? `${i * 40}ms` : "0ms" }}
                    >
                      {isActive && <span className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r-full" style={{ backgroundColor: cat.color }} />}
                      <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl transition-all duration-200 ${
                        isActive ? "bg-background shadow-sm scale-110" : "bg-secondary group-hover:bg-background/70 group-hover:scale-105"
                      }`}>
                        <feature.icon className={`h-4 w-4 transition-colors duration-200 ${isActive ? cat.textClass : "text-muted-foreground group-hover:text-foreground"}`} />
                      </div>
                      <div className="flex flex-1 items-center gap-2">
                        <span className={`text-sm font-medium transition-colors duration-200 ${
                          isActive ? `${cat.textClass} font-semibold` : "text-muted-foreground group-hover:text-foreground"
                        }`}>{feature.title}</span>
                        {feature.badge && (
                          <span className="flex items-center gap-1 rounded-full bg-blue-500/10 px-1.5 py-0.5 text-[9px] font-bold text-blue-500">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500" />
                            {feature.badge}
                          </span>
                        )}
                      </div>
                      {isActive ? (
                        <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: cat.color }}>
                          <Check className="h-3 w-3 text-white" />
                        </div>
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5 flex-shrink-0 text-transparent transition-colors duration-200 group-hover:text-muted-foreground" />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )

  return (
    <section ref={sectionRef} id="fonctionnalites" className="relative overflow-hidden bg-background py-24 lg:py-32">

      {/* Background décor */}
      <div ref={glowRef} className="pointer-events-none absolute left-0 top-0 h-full w-1/2 rounded-full blur-[120px]" style={{ backgroundColor: `${activeCat.color}12` }} />
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: "radial-gradient(circle, hsl(222 47% 11%) 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">

        {/* Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div data-header className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Fonctionnalités</span>
          </div>
          <h2 data-header className="font-display text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">
              Nos{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-primary via-[hsl(142_71%_45%)] to-[hsl(142_70%_58%)] bg-clip-text text-transparent">
                  Supers Pouvoirs
                </span>
                <span className="absolute -bottom-1 left-0 right-0 h-3 rounded bg-primary/10" />
              </span>
            </span>
          </h2>
          <p data-header className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Une plateforme complète pensée pour simplifier chaque aspect de vos compétitions.
          </p>
          <div data-header className="mt-5 flex items-center justify-center gap-3 text-xs text-muted-foreground">
            {categories.map((cat, i) => (
              <span key={cat.key} className="flex items-center gap-1.5">
                {i > 0 && <span className="opacity-30">·</span>}
                <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: cat.color }} />
                <span>{cat.label}</span>
                <span className="font-semibold text-foreground">{cat.features.length}</span>
              </span>
            ))}
          </div>
        </div>

        {/* ── MOBILE / TABLETTE (< lg) — slider inline + description + accordion */}
        <div className="lg:hidden">
          {renderSlider(true)}
          {renderDesc()}
          <div className="mt-6">{renderAccordion()}</div>
        </div>

        {/* ── DESKTOP (>= lg) — deux colonnes */}
        <div className="hidden lg:flex lg:flex-row lg:items-start lg:gap-10 xl:gap-14">

          {/* Left sticky: slider + description */}
          <div data-left-col className="lg:sticky lg:top-24 lg:w-[580px] xl:w-[640px] lg:flex-shrink-0">
            {renderSlider(false)}
            {renderDesc()}
          </div>

          {/* Right: accordion */}
          <div data-right-col className="flex-1 min-w-0">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Explorez les fonctionnalités
            </p>
            {renderAccordion()}
            <p className="mt-5 text-xs text-muted-foreground">
              Cliquez sur une fonctionnalité pour voir l'aperçu dans l'application.
            </p>
          </div>
        </div>

      </div>

      {/* ── Lightbox ──────────────────────────────────────────────────────── */}
      {lightboxOpen && (
        <div
          ref={lightboxRef}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setLightboxOpen(false)}
        >
          {/* Image container — stopPropagation pour ne pas fermer en cliquant l'image */}
          <div
            data-lb-img
            className="relative flex max-h-[90vh] max-w-[92vw] flex-col overflow-hidden rounded-2xl bg-card shadow-2xl lg:max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex flex-shrink-0 items-center justify-between border-b border-border bg-card/95 px-5 py-3 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${activeCat.bgClass}`}>
                  <activeFeature.icon className={`h-4 w-4 ${activeCat.textClass}`} />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{activeFeature.title}</p>
                  <p className={`text-xs font-medium ${activeCat.textClass}`}>{activeCat.label}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs tabular-nums text-muted-foreground">
                  {globalIdx + 1} / {allFeatures.length}
                </span>
                <button
                  onClick={() => setLightboxOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Image */}
            <div className="relative flex-1 overflow-hidden bg-secondary/30">
              <img
                src={activeFeature.imageSrc}
                alt={activeFeature.title}
                className="h-full max-h-[80vh] w-full object-contain"
                draggable={false}
              />
            </div>

            {/* Navigation prev/next */}
            <button
              onClick={() => goTo((globalIdx - 1 + allFeatures.length) % allFeatures.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-background/90 shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-90"
            >
              <ChevronLeft className="h-5 w-5 text-foreground" />
            </button>
            <button
              onClick={() => goTo((globalIdx + 1) % allFeatures.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-background/90 shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-90"
            >
              <ChevronRight className="h-5 w-5 text-foreground" />
            </button>
          </div>

          {/* Hint clavier */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-[11px] text-white/60 backdrop-blur-sm">
            <span>← → Naviguer</span>
            <span className="opacity-40">·</span>
            <span>Esc Fermer</span>
          </div>
        </div>
      )}
    </section>
  )
}
