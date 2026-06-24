"use client"

import { useRef, useEffect, useState } from "react"
import { Crown, Music, GraduationCap, Drum, ArrowRight, type LucideIcon } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface UseCase {
  icon: LucideIcon
  title: string
  description: string
  image: string
  stats: string
}

const useCases: UseCase[] = [
  {
    icon: Crown,
    title: "Competition de beaute",
    description: "Miss & Mister, elections de reine ou roi : creez un vote professionnel et equitable pour vos evenements de mode et de beaute.",
    image: "/images/use-case-beauty.jpg",
    stats: "200+ competitions lancees",
  },
  {
    icon: Music,
    title: "Competition de talents",
    description: "Chant, danse, photo, slam : laissez le public elire le meilleur talent grace a un systeme de vote transparent.",
    image: "/images/use-case-talent.jpg",
    stats: "150+ shows organises",
  },
  {
    icon: GraduationCap,
    title: "Votes etudiants",
    description: "Elections de delegues, competitions inter-ecoles, votes associatifs transparents sur campus.",
    image: "/images/use-case-student.jpg",
    stats: "80+ campus",
  },
  {
    icon: Drum,
    title: "Evenements culturels",
    description: "Festivals, journees culturelles, competitions culinaires : engagez et faites participer votre audience.",
    image: "/images/use-case-cultural.jpg",
    stats: "100+ festivals",
  },
]

export function UseCases() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const [activeCase, setActiveCase] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-ucheader]"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
      )

      gsap.fromTo(
        el.querySelectorAll("[data-uccard]"),
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.5, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: el.querySelector("[data-uc-content]"), start: "top 80%" } }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  // Animate image on tab change
  useEffect(() => {
    if (!imageRef.current) return
    gsap.fromTo(
      imageRef.current,
      { opacity: 0, scale: 0.96, y: 10 },
      { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: "power3.out" }
    )
  }, [activeCase])

  return (
    <section ref={sectionRef} id="cas-usage" className="bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span data-ucheader className="text-sm font-semibold uppercase tracking-wider text-primary">
            {"Cas d'usage"}
          </span>
          <h2 data-ucheader className="mt-3 font-display text-3xl font-bold text-card-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">{"Pour tous types de competitions"}</span>
          </h2>
          <p data-ucheader className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {"Votarea s'adapte a tous les secteurs et types d'evenements."}
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12" data-uc-content>
          {/* Left: Tabs */}
          <div className="flex flex-col gap-3 lg:w-5/12">
            {useCases.map((uc, i) => (
              <button
                data-uccard
                key={uc.title}
                onClick={() => setActiveCase(i)}
                className={`group relative flex items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ${
                  activeCase === i
                    ? "border-primary/30 bg-primary/[0.04] shadow-lg shadow-primary/5"
                    : "border-border bg-background hover:border-primary/20 hover:shadow-md"
                }`}
              >
                <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                  activeCase === i
                    ? "bg-primary shadow-lg shadow-primary/25 scale-110"
                    : "bg-primary/10 group-hover:bg-primary/15"
                }`}>
                  <uc.icon className={`h-6 w-6 transition-colors duration-300 ${
                    activeCase === i ? "text-primary-foreground" : "text-primary"
                  }`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-base font-bold text-foreground">{uc.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{uc.description}</p>
                  {activeCase === i && (
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      {"En savoir plus"}
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  )}
                </div>
                {activeCase === i && (
                  <div className="absolute -left-px top-4 bottom-4 w-1 rounded-r-full bg-primary" />
                )}
              </button>
            ))}
          </div>

          {/* Right: Image + info */}
          <div className="lg:w-7/12">
            <div ref={imageRef} className="sticky top-24 overflow-hidden rounded-2xl border border-border shadow-2xl shadow-foreground/5">
              <div className="relative aspect-[16/10]">
                <img
                  src={useCases[activeCase].image}
                  alt={useCases[activeCase].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-background">{useCases[activeCase].title}</h3>
                      <p className="mt-1 text-sm text-background/70">{useCases[activeCase].description}</p>
                    </div>
                    <span className="hidden flex-shrink-0 rounded-full bg-primary/90 px-4 py-2 text-sm font-bold text-primary-foreground sm:block">
                      {useCases[activeCase].stats}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
