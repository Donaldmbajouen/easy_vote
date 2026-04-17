"use client"

import { useRef, useEffect, useState } from "react"
import {
  Infinity,
  Globe,
  Palette,
  BarChart3,
  LineChart,
  FileDown,
  Timer,
  Wallet,
  UserCog,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface Feature {
  icon: LucideIcon
  title: string
  description: string
  category: string
}

const features: Feature[] = [
  { icon: Infinity, title: "Concours illimites", description: "Creez autant de concours que vous souhaitez, sans restriction ni surcharge.", category: "Gestion" },
  { icon: Globe, title: "Sous-domaines personnalises", description: "Chaque concours obtient son propre sous-domaine unique et professionnel.", category: "Gestion" },
  { icon: Palette, title: "Personnalisation du design", description: "Logo, couleurs, banniere : adaptez l'apparence a votre marque.", category: "Gestion" },
  { icon: BarChart3, title: "Classement en temps reel", description: "Les resultats se mettent a jour instantanement, en toute transparence.", category: "Temps reel" },
  { icon: LineChart, title: "Dashboard analytics", description: "Suivez les performances avec des metriques detaillees et graphiques.", category: "Temps reel" },
  { icon: FileDown, title: "Export des resultats", description: "Exportez vos resultats en Excel ou PDF a tout moment.", category: "Temps reel" },
  { icon: Timer, title: "Cloture automatique", description: "Planifiez la fin du concours et generez les rapports finaux.", category: "Securite" },
  { icon: Wallet, title: "Gestion des paiements", description: "Gerez les revenus, retraits et commissions de facon centralisee.", category: "Securite" },
  { icon: UserCog, title: "Moderation des candidats", description: "Validez, modifiez ou retirez des candidats en toute simplicite.", category: "Securite" },
  { icon: ShieldCheck, title: "Anti-fraude avance", description: "Systemes avances pour garantir l'integrite de chaque vote.", category: "Securite" },
]

const categories = ["Tous", "Gestion", "Temps reel", "Securite"]

export function Features() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [activeCategory, setActiveCategory] = useState("Tous")

  const filteredFeatures = activeCategory === "Tous" ? features : features.filter((f) => f.category === activeCategory)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-header]"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  // Animate cards on filter change
  useEffect(() => {
    if (!gridRef.current) return
    const cards = gridRef.current.querySelectorAll("[data-card]")
    gsap.fromTo(
      cards,
      { opacity: 0, y: 25, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.06, ease: "power3.out" }
    )
  }, [activeCategory])

  return (
    <section ref={sectionRef} id="fonctionnalites" className="bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span data-header className="text-sm font-semibold uppercase tracking-wider text-primary">
            Fonctionnalites
          </span>
          <h2 data-header className="mt-3 font-display text-3xl font-bold text-card-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">{"Tout ce dont un organisateur a besoin"}</span>
          </h2>
          <p data-header className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {"Une plateforme complete pensee pour simplifier chaque aspect de vos concours."}
          </p>
        </div>

        {/* Category tabs */}
        <div data-header className="mx-auto mb-12 flex max-w-lg flex-wrap items-center justify-center gap-2 rounded-2xl border border-border bg-secondary/50 p-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "text-muted-foreground hover:bg-card hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {filteredFeatures.map((feature) => (
            <div
              data-card
              key={feature.title}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute -right-12 -top-12 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
              </div>

              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/25 group-hover:scale-110">
                <feature.icon className="h-6 w-6 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
              </div>
              <h3 className="font-display text-base font-bold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>

              <span className="mt-auto pt-4 text-xs font-semibold uppercase tracking-wider text-primary/60">
                {feature.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
