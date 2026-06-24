"use client"

import { useRef, useEffect } from "react"
import { Globe2, Server, Scale, Headphones, ShieldCheck } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const reasons = [
  {
    icon: Globe2,
    title: "Pense pour l'Afrique et l'international",
    description: "Mobile Money, multi-langues, adapte aux realites du terrain et des marches emergents.",
    highlight: true,
  },
  {
    icon: Server,
    title: "Haute performance",
    description: "Infrastructure scalable supportant plus de 10 000 votes simultanes sans ralentissement.",
    highlight: false,
  },
  {
    icon: Scale,
    title: "Resultats fiables et transparents",
    description: "Systeme anti-fraude avance avec audit complet de chaque vote pour une confiance totale.",
    highlight: false,
  },
  {
    icon: Headphones,
    title: "Support organisateurs dedie",
    description: "Une equipe disponible 24/7 pour vous accompagner a chaque etape de votre competition.",
    highlight: false,
  },
  {
    icon: ShieldCheck,
    title: "Technologie securisee",
    description: "Chiffrement de bout en bout, sauvegardes automatiques et conformite aux normes.",
    highlight: false,
  },
]

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-wh]"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
      )

      gsap.fromTo(
        el.querySelectorAll("[data-whcard]"),
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el.querySelector("[data-whgrid]"), start: "top 80%" } }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-gradient-to-b from-muted/30 via-background to-background pt-12 pb-24 lg:pt-16 lg:pb-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span data-wh className="text-sm font-semibold uppercase tracking-wider text-primary">
            Nos avantages
          </span>
          <h2 data-wh className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">{"Pourquoi les organisateurs nous choisissent"}</span>
          </h2>
          <p data-wh className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {"La plateforme qui comprend vos besoins et simplifie votre quotidien."}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-whgrid>
          {reasons.map((reason) => (
            <div
              data-whcard
              key={reason.title}
              className={`group relative overflow-hidden rounded-2xl border p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                reason.highlight
                  ? "border-primary/20 bg-primary/[0.04] md:col-span-2 lg:col-span-1 hover:border-primary/40"
                  : "border-border bg-card hover:border-primary/30"
              }`}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/8 blur-2xl" />
              </div>

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/25 group-hover:scale-110">
                <reason.icon className="h-7 w-7 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">{reason.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{reason.description}</p>

              {reason.highlight && (
                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
                  Notre specialite
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
