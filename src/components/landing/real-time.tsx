"use client"

import { useEffect, useRef, useState } from "react"
import { Activity, Bell, Zap, TrendingUp, Users } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

function AnimatedStat({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const obj = { val: 0 }
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: target,
        duration: 2.5,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none none" },
        onUpdate: () => { el.textContent = Math.floor(obj.val).toLocaleString("fr-FR") + suffix },
      })
    }, el)

    return () => ctx.revert()
  }, [target, suffix])

  return (
    <div className="text-center">
      <p className="font-display text-4xl font-bold text-primary md:text-5xl">
        <span ref={ref}>{"0" + suffix}</span>
      </p>
      <p className="mt-2 text-sm text-background/60">{label}</p>
    </div>
  )
}

const liveEvents = [
  { text: "Princesse N. vient de recevoir 15 votes", time: "A l'instant", isNew: true },
  { text: "Nouveau record : 500 votes en 1 heure", time: "Il y a 2 min", isNew: true },
  { text: "Le classement a change !", time: "Il y a 5 min", isNew: false },
  { text: "Donald M. passe en 2e position", time: "Il y a 8 min", isNew: false },
]

export function RealTime() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visibleEvents, setVisibleEvents] = useState(2)

  // Incrementally show events
  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleEvents((prev) => (prev < liveEvents.length ? prev + 1 : prev))
    }, 1500)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-rtheader]"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
      )

      gsap.fromTo(
        el.querySelectorAll("[data-rt-card]"),
        { opacity: 0, y: 50, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: el.querySelector("[data-rt-grid]"), start: "top 80%" } }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-foreground py-24 lg:py-32">
      {/* Animated background */}
      <div className="absolute inset-0 -z-0 overflow-hidden">
        <div className="absolute -right-1/4 top-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -left-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl" />
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span data-rtheader className="flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
            <Activity className="h-4 w-4" />
            Temps reel
          </span>
          <h2 data-rtheader className="mt-3 font-display text-3xl font-bold text-background md:text-4xl lg:text-5xl">
            <span className="text-balance">{"Le vote en direct, zero latence"}</span>
          </h2>
          <p data-rtheader className="mt-4 text-lg leading-relaxed text-background/60">
            {"Chaque vote est comptabilise instantanement. Les classements se mettent a jour en direct."}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3" data-rt-grid>
          {/* Stat counters */}
          <div data-rt-card className="flex flex-col items-center justify-center gap-10 rounded-2xl border border-background/10 bg-background/5 p-8 backdrop-blur-sm">
            <AnimatedStat target={8440} suffix="" label="Votes en direct" />
            <AnimatedStat target={247} suffix="" label="Votants actifs" />
            <div className="flex items-center gap-3 rounded-xl bg-primary/10 px-5 py-3">
              <Users className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-background/50">Pic simultane</p>
                <p className="font-display text-sm font-bold text-background">1 247 votants/min</p>
              </div>
            </div>
          </div>

          {/* Real-time features */}
          <div data-rt-card className="flex flex-col gap-5 rounded-2xl border border-background/10 bg-background/5 p-8 backdrop-blur-sm">
            <h3 className="font-display text-lg font-bold text-background">Mise a jour instantanee</h3>
            {[
              { icon: Zap, text: "Compteurs de votes mis a jour en millisecondes", detail: "WebSocket temps reel" },
              { icon: TrendingUp, text: "Classement dynamique sans rechargement", detail: "Push instantane" },
              { icon: Bell, text: "Notifications push en temps reel", detail: "Alertes personnalisees" },
            ].map((item) => (
              <div key={item.text} className="group flex items-start gap-3 rounded-xl bg-background/5 p-4 transition-all duration-300 hover:bg-background/10">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/20 transition-all duration-300 group-hover:bg-primary/30 group-hover:scale-110">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium leading-relaxed text-background/80">{item.text}</p>
                  <p className="mt-0.5 text-xs text-primary/70">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Simulated activity feed */}
          <div data-rt-card className="flex flex-col gap-4 rounded-2xl border border-background/10 bg-background/5 p-8 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-background">Activite en direct</h3>
              <span className="flex items-center gap-1.5 rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">
                <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                LIVE
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {liveEvents.slice(0, visibleEvents).map((n, i) => (
                <div
                  key={n.text}
                  className={`rounded-xl border border-background/10 bg-background/5 p-4 transition-all duration-500 ${
                    i === 0 ? "ring-1 ring-primary/30" : ""
                  }`}
                  style={{ animationDelay: `${i * 200}ms` }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-background/90">{n.text}</p>
                    {n.isNew && (
                      <span className="flex-shrink-0 rounded bg-primary/20 px-1.5 py-0.5 text-[10px] font-bold text-primary">NEW</span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-background/40">{n.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
