"use client"

import { useRef, useEffect, useState } from "react"
import { PenLine, UserPlus, BarChart3, Check } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const steps = [
  {
    number: "01",
    icon: PenLine,
    title: "Creez votre concours",
    description: "Definissez le nom, les dates, le prix du vote et le design. Obtenez votre sous-domaine personnalise en quelques clics.",
    details: ["Nom et description du concours", "Prix par vote personnalisable", "Sous-domaine automatique", "Design et branding sur mesure"],
  },
  {
    number: "02",
    icon: UserPlus,
    title: "Ajoutez vos candidats",
    description: "Ajoutez les participants manuellement ou par import CSV. Organisez par categories et validez chaque profil.",
    details: ["Ajout manuel ou import CSV", "Photos et biographies", "Categories multiples", "Validation et moderation"],
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Collectez les votes",
    description: "Les votes arrivent en temps reel avec paiement securise. Suivez le classement live et les statistiques detaillees.",
    details: ["Paiements securises (carte & Mobile Money)", "Classement en direct", "Notifications temps reel", "Rapports et exports PDF/Excel"],
  },
]

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        el.querySelectorAll("[data-header]"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
      )

      // Steps animation
      gsap.fromTo(
        el.querySelectorAll("[data-step]"),
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: el.querySelector("[data-steps-grid]"), start: "top 80%" } }
      )

      // Detail panel
      gsap.fromTo(
        el.querySelector("[data-detail]"),
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el.querySelector("[data-detail]"), start: "top 80%" } }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  // Animate detail content on step change
  const detailRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!detailRef.current) return
    gsap.fromTo(
      detailRef.current.children,
      { opacity: 0, x: 15 },
      { opacity: 1, x: 0, duration: 0.4, stagger: 0.06, ease: "power3.out" }
    )
  }, [activeStep])

  return (
    <section ref={sectionRef} id="comment-ca-marche" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span data-header className="text-sm font-semibold uppercase tracking-wider text-primary">
            Simple & rapide
          </span>
          <h2 data-header className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">{"Comment ca marche ?"}</span>
          </h2>
          <p data-header className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {"Trois etapes suffisent pour lancer votre concours professionnel."}
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12" data-steps-grid>
          {/* Left: Step cards */}
          <div className="flex flex-col gap-4 lg:w-1/2">
            {steps.map((step, i) => (
              <button
                data-step
                key={step.number}
                onClick={() => setActiveStep(i)}
                className={`group relative flex items-start gap-5 rounded-2xl border p-6 text-left transition-all duration-300 ${
                  activeStep === i
                    ? "border-primary/30 bg-primary/[0.04] shadow-lg shadow-primary/5"
                    : "border-border bg-card hover:border-primary/20 hover:shadow-md"
                }`}
              >
                {/* Step number connector */}
                <div className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl transition-all duration-300 ${
                  activeStep === i
                    ? "bg-primary shadow-lg shadow-primary/25 scale-110"
                    : "bg-secondary group-hover:bg-primary/10"
                }`}>
                  <step.icon className={`h-7 w-7 transition-colors duration-300 ${
                    activeStep === i ? "text-primary-foreground" : "text-muted-foreground group-hover:text-primary"
                  }`} />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`font-display text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
                      activeStep === i ? "text-primary" : "text-muted-foreground"
                    }`}>
                      Etape {step.number}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-foreground">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>

                {/* Active indicator */}
                {activeStep === i && (
                  <div className="absolute -left-px top-4 bottom-4 w-1 rounded-r-full bg-primary" />
                )}
              </button>
            ))}
          </div>

          {/* Right: Detail panel with checklist */}
          <div data-detail className="lg:w-1/2">
            <div className="sticky top-24 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/[0.04] to-accent/[0.02] p-8 lg:p-10">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                  {(() => {
                    const Icon = steps[activeStep].icon
                    return <Icon className="h-6 w-6" />
                  })()}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">Etape {steps[activeStep].number}</span>
                  <h3 className="font-display text-xl font-bold text-foreground">{steps[activeStep].title}</h3>
                </div>
              </div>

              <div ref={detailRef} className="flex flex-col gap-3">
                {steps[activeStep].details.map((detail) => (
                  <div key={detail} className="flex items-center gap-3 rounded-xl bg-card px-4 py-3 shadow-sm">
                    <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{detail}</span>
                  </div>
                ))}
              </div>

              {/* Progress bar */}
              <div className="mt-8 flex items-center gap-2">
                {steps.map((_, i) => (
                  <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                    i <= activeStep ? "bg-primary" : "bg-border"
                  }`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
