"use client"

import { useRef, useEffect } from "react"
import { MessageSquareX, ShieldAlert, Code, Clock, Zap, Eye, CreditCard, Puzzle, ArrowRight, ArrowDown } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const problems = [
  { icon: MessageSquareX, text: "Votes SMS depasses et couteux" },
  { icon: ShieldAlert, text: "Manque de transparence des resultats" },
  { icon: Clock, text: "Resultats contestes par les participants" },
  { icon: Code, text: "Outils techniques complexes a deployer" },
]

const solutions = [
  { icon: Puzzle, text: "Plateforme cle en main, zero code" },
  { icon: Eye, text: "Resultats transparents en temps reel" },
  { icon: CreditCard, text: "Paiements modernes et securises" },
  { icon: Zap, text: "Lancement en quelques minutes" },
]

export function ProblemSolution() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const problemRef = useRef<HTMLDivElement>(null)
  const arrowRef = useRef<HTMLDivElement>(null)
  const solutionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      // Header
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: headerRef.current, start: "top 85%" } }
        )
      }

      // Problem card slides in from left
      if (problemRef.current) {
        gsap.fromTo(
          problemRef.current,
          { opacity: 0, x: -60 },
          { opacity: 1, x: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: problemRef.current, start: "top 80%" } }
        )
        gsap.fromTo(
          problemRef.current.querySelectorAll("[data-item]"),
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: problemRef.current, start: "top 75%" } }
        )
      }

      // Arrow animation
      if (arrowRef.current) {
        gsap.fromTo(
          arrowRef.current,
          { opacity: 0, scale: 0 },
          { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)", scrollTrigger: { trigger: arrowRef.current, start: "top 80%" } }
        )
      }

      // Solution card slides in from right
      if (solutionRef.current) {
        gsap.fromTo(
          solutionRef.current,
          { opacity: 0, x: 60 },
          { opacity: 1, x: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: solutionRef.current, start: "top 80%" } }
        )
        gsap.fromTo(
          solutionRef.current.querySelectorAll("[data-item]"),
          { opacity: 0, x: 20 },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: solutionRef.current, start: "top 75%" } }
        )
      }
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div ref={headerRef} className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Pourquoi Votarea ?
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-card-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">{"Fini les galeres d'organisation"}</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {"Votarea est la solution tout-en-un pour creer, gerer et monetiser vos competitions de votes en toute securite."}
          </p>
        </div>
        
        <div className="flex flex-col items-center gap-6 md:flex-row md:gap-8">
          {/* Problems column */}
          <div ref={problemRef} className="w-full flex-1 rounded-2xl border border-destructive/20 bg-destructive/[0.03] p-8">
            <h3 className="mb-6 font-display text-lg font-bold text-destructive">Avant Votarea</h3>
            <div className="flex flex-col gap-4">
              {problems.map((item) => (
                <div data-item key={item.text} className="group flex items-center gap-4 rounded-xl bg-destructive/5 px-4 py-3.5 transition-all duration-300 hover:bg-destructive/10">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-destructive/10 transition-transform duration-300 group-hover:scale-110">
                    <item.icon className="h-5 w-5 text-destructive" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Flèche entre les deux cartes — ↓ mobile (empilé), → desktop (côte à côte) */}
          <div ref={arrowRef} className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/25">
            <ArrowDown className="h-6 w-6 text-primary-foreground md:hidden" />
            <ArrowRight className="hidden h-6 w-6 text-primary-foreground md:block" />
          </div>

          {/* Solutions column */}
          <div ref={solutionRef} className="w-full flex-1 rounded-2xl border border-primary/20 bg-primary/[0.03] p-8">
            <h3 className="mb-6 font-display text-lg font-bold text-primary">Avec Votarea</h3>
            <div className="flex flex-col gap-4">
              {solutions.map((item) => (
                <div data-item key={item.text} className="group flex items-center gap-4 rounded-xl bg-primary/5 px-4 py-3.5 transition-all duration-300 hover:bg-primary/10">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
