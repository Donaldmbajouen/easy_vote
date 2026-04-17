"use client"

import { useRef, useEffect } from "react"
import { CreditCard, Smartphone, Eye, RotateCcw, Lock, CheckCircle2 } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const paymentFeatures = [
  { icon: CreditCard, title: "Carte bancaire", description: "Visa, Mastercard et cartes internationales." },
  { icon: Smartphone, title: "Mobile Money", description: "Orange Money, MTN Money, Wave et tous les operateurs." },
  { icon: Eye, title: "Commission simple", description: "Juste 10% sur chaque vote. Pas de frais caches." },
  { icon: CheckCircle2, title: "Engagement zero", description: "Pas d'abonnement, pas de frais de mise en service." },
  { icon: Lock, title: "Securite bancaire", description: "Chiffrement SSL, conformite PCI-DSS." },
  { icon: RotateCcw, title: "Retraits rapides", description: "Vers votre compte bancaire ou mobile." },
]

export function Payments() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-payheader]"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
      )

      // Image animate
      gsap.fromTo(
        el.querySelector("[data-payimage]"),
        { opacity: 0, x: -50, scale: 0.95 },
        { opacity: 1, x: 0, scale: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el.querySelector("[data-payimage]"), start: "top 80%" } }
      )

      gsap.fromTo(
        el.querySelectorAll("[data-paycard]"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: el.querySelector("[data-paygrid]"), start: "top 80%" } }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="tarifs" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span data-payheader className="text-sm font-semibold uppercase tracking-wider text-primary">
            Paiements
          </span>
          <h2 data-payheader className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">{"Une seule commission de 10%, c'est tout"}</span>
          </h2>
          <p data-payheader className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {"Pas de frais de creation, pas d'abonnement. Nous ne prenons que 10% sur les votes collectes."}
          </p>
        </div>

        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Left: Image */}
          <div data-payimage className="w-full lg:w-5/12">
            <div className="relative overflow-hidden rounded-2xl border border-border shadow-2xl shadow-foreground/5">
              <img
                src="/images/mobile-payment.jpg"
                alt="Paiement mobile securise sur Votechain"
                width={500}
                height={350}
                className="w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent" />

              {/* Floating badge */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-xl bg-card/90 px-4 py-3 shadow-lg backdrop-blur-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Lock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-card-foreground">Paiements securises</p>
                  <p className="text-xs text-muted-foreground">Chiffrement SSL 256 bits</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Feature grid */}
          <div className="flex-1" data-paygrid>
            <div className="grid gap-4 sm:grid-cols-2">
              {paymentFeatures.map((feature) => (
                <div
                  data-paycard
                  key={feature.title}
                  className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:-translate-y-0.5"
                >
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10 transition-all duration-300 group-hover:bg-accent/20 group-hover:scale-110">
                    <feature.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-card-foreground">{feature.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
