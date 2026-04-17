"use client"

import { useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, CalendarCheck, Sparkles } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-cta]"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
      )

      // Floating sparkles
      const sparkles = el.querySelectorAll("[data-sparkle]")
      sparkles.forEach((s, i) => {
        gsap.to(s, {
          y: "random(-25, 25)",
          x: "random(-20, 20)",
          rotation: "random(-15, 15)",
          duration: "random(3, 5)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.8,
        })
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-primary py-24 lg:py-32">
      {/* Background effects */}
      <div className="absolute inset-0 -z-0 overflow-hidden">
        <div className="absolute -right-1/4 -top-1/2 h-[500px] w-[500px] rounded-full bg-background/5 blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Floating sparkles */}
      <Sparkles data-sparkle className="absolute left-[10%] top-[20%] h-6 w-6 text-primary-foreground/20" />
      <Sparkles data-sparkle className="absolute right-[15%] top-[30%] h-5 w-5 text-primary-foreground/15" />
      <Sparkles data-sparkle className="absolute left-[25%] bottom-[20%] h-4 w-4 text-primary-foreground/20" />
      <Sparkles data-sparkle className="absolute right-[30%] bottom-[25%] h-6 w-6 text-primary-foreground/10" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center lg:px-8">
        <div data-cta className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2 backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-primary-foreground" />
          <span className="text-sm font-semibold text-primary-foreground">Commencez gratuitement</span>
        </div>

        <h2 data-cta className="font-display text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
          <span className="text-balance">{"Lancez votre concours des aujourd'hui"}</span>
        </h2>
        <p data-cta className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80">
          {"Creez votre concours en quelques minutes et commencez a collecter des votes. Aucune competence technique requise, aucune carte bancaire."}
        </p>

        <div data-cta className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="group bg-background text-foreground shadow-2xl transition-all duration-300 hover:bg-background/90 hover:shadow-3xl hover:-translate-y-0.5"
          >
            {"Creer mon concours"}
            <ArrowRight className="ml-2 h-6 w-8 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
          {/* <Button
            size="lg"
            variant="outline"
            className="border-primary-foreground text-primary-foreground transition-all duration-300 hover:bg-primary-foreground/10 hover:border-primary-foreground/50"
          >
            <CalendarCheck className="mr-2 h-4 w-4" />
            {"Demander une demo"}
          </Button> */}
        </div>

        <p data-cta className="mt-8 text-sm text-primary-foreground/50">
          {"Rejoint par plus de 1 200 organisateurs en Afrique et dans le monde"}
        </p>
      </div>
    </section>
  )
}
