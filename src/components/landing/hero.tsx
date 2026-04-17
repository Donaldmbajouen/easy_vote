"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, TrendingUp, Users, Trophy, CheckCircle2 } from "lucide-react"
import gsap from "gsap"

const candidates = [
  { name: "Amina K.", votes: 2847, avatar: "AK", change: "+127" },
  { name: "David M.", votes: 2134, avatar: "DM", change: "+89" },
  { name: "Fatou S.", votes: 1892, avatar: "FS", change: "+54" },
  { name: "Jean-Pierre L.", votes: 1567, avatar: "JL", change: "+32" },
]

function LiveLeaderboard() {
  const boardRef = useRef<HTMLDivElement>(null)
  const [votes, setVotes] = useState(candidates.map((c) => c.votes))

  useEffect(() => {
    const interval = setInterval(() => {
      setVotes((prev) =>
        prev.map((v) => v + Math.floor(Math.random() * 5))
      )
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const el = boardRef.current
    if (!el) return
    const tl = gsap.timeline({ delay: 0.8 })
    tl.fromTo(el, { opacity: 0, y: 30, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" })
    tl.fromTo(
      el.querySelectorAll("[data-row]"),
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.5, stagger: 0.12, ease: "power3.out" },
      "-=0.4"
    )
  }, [])

  return (
    <div ref={boardRef} className="relative rounded-2xl border border-border bg-card p-6 shadow-2xl shadow-primary/5">
      {/* Glow effect */}
      <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-accent/20 blur-sm" />

      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-accent" />
          <h3 className="font-display text-sm font-semibold text-card-foreground">Classement en direct</h3>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          LIVE
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {candidates.map((c, i) => (
          <div
            data-row
            key={c.name}
            className="group flex items-center gap-3 rounded-xl bg-secondary/60 px-4 py-3 transition-all duration-300 hover:bg-secondary hover:shadow-md hover:-translate-y-0.5"
          >
            <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
              i === 0 ? "bg-accent text-accent-foreground" : "bg-foreground text-background"
            }`}>
              {i + 1}
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary ring-2 ring-primary/10">
              {c.avatar}
            </div>
            <span className="flex-1 text-sm font-medium text-card-foreground">{c.name}</span>
            <div className="flex items-center gap-2">
              <span className="hidden text-xs font-semibold text-primary sm:inline">{c.change}</span>
              <TrendingUp className="h-3.5 w-3.5 text-primary" />
              <span className="min-w-[3.5rem] text-right font-display text-sm font-bold tabular-nums text-card-foreground transition-all duration-500">
                {votes[i].toLocaleString("fr-FR")}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between rounded-xl bg-primary/5 px-4 py-3">
        <span className="text-xs font-medium text-muted-foreground">Total votes</span>
        <span className="font-display text-lg font-bold tabular-nums text-primary">
          {votes.reduce((a, b) => a + b, 0).toLocaleString("fr-FR")}
        </span>
      </div>
    </div>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })

    if (badgeRef.current) {
      tl.fromTo(badgeRef.current, { opacity: 0, y: 20, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.5)" })
    }
    if (textRef.current) {
      const els = textRef.current.querySelectorAll("[data-hero]")
      tl.fromTo(els, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" }, "-=0.2")
    }
    if (imageRef.current) {
      tl.fromTo(imageRef.current, { opacity: 0, scale: 0.92, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.5")
    }
  }, [])

  // Floating particles effect
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const particles = el.querySelectorAll("[data-particle]")
    particles.forEach((p, i) => {
      gsap.to(p, {
        y: "random(-20, 20)",
        x: "random(-15, 15)",
        duration: "random(3, 5)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.5,
      })
    })
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-background pb-20 pt-16 lg:pb-32 lg:pt-24">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div data-particle className="absolute right-[10%] top-[15%] h-3 w-3 rounded-full bg-primary/20" />
        <div data-particle className="absolute left-[15%] top-[30%] h-2 w-2 rounded-full bg-accent/30" />
        <div data-particle className="absolute right-[25%] bottom-[25%] h-4 w-4 rounded-full bg-primary/10" />
        <div data-particle className="absolute left-[8%] bottom-[20%] h-2.5 w-2.5 rounded-full bg-accent/20" />
        <div data-particle className="absolute right-[40%] top-[10%] h-2 w-2 rounded-full bg-primary/15" />
        <div className="absolute -right-1/4 -top-1/4 h-[700px] w-[700px] rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="absolute -bottom-1/4 -left-1/4 h-[600px] w-[600px] rounded-full bg-accent/[0.04] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Left content */}
          <div ref={textRef} className="flex-1 text-center lg:text-left">
            <div ref={badgeRef} className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 shadow-sm">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-xs font-semibold text-primary">
                {"Plus de 500 concours lances en 2025"}
              </span>
            </div>

            <h1 data-hero className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl">
              <span className="text-balance">
                {"Creez des concours de votes "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-primary">professionnels</span>
                  <span className="absolute -bottom-1 left-0 z-0 h-3 w-full bg-primary/10 rounded" />
                </span>
                {" en temps reel"}
              </span>
            </h1>

            <p data-hero className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground lg:mx-0">
              {"Lancez, gerez et monetisez vos concours de votes sans developpement. Paiements securises, classements en direct, zero code requis."}
            </p>

            <div data-hero className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
              <Button size="lg" className="group relative bg-primary text-primary-foreground shadow-xl shadow-primary/25 transition-all duration-300 hover:bg-primary/90 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5">
                <span className="relative z-10 flex items-center">
                  {"Creer un concours gratuitement"}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Button>
              <Button size="lg" variant="outline" className="group border-border text-foreground transition-all duration-300 hover:bg-secondary hover:border-primary/30">
                <Play className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                {"Voir la demo en video"}
              </Button>
            </div>

            <div data-hero className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground lg:justify-start">
              {["Aucune carte requise", "Configuration en 5 min", "Support 24/7"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  {t}
                </span>
              ))}
            </div>

            <div data-hero className="mt-12 flex flex-wrap items-center justify-center gap-10 lg:justify-start">
              {[
                { label: "Concours lances", value: "500+" },
                { label: "Votes collectes", value: "2M+" },
                { label: "Organisateurs", value: "1 200+" },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <p className="font-display text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: dashboard image + floating leaderboard */}
          <div ref={imageRef} className="relative w-full max-w-md flex-shrink-0 lg:max-w-lg">
            {/* Dashboard screenshot behind */}
            <div className="relative overflow-hidden rounded-2xl border border-border shadow-2xl shadow-foreground/5">
              <img
                src="/images/hero-dashboard.jpg"
                alt="Tableau de bord Votechain montrant le classement en temps reel"
                width={600}
                height={400}
                className="w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent" />
            </div>

            {/* Floating leaderboard card */}
            <div className="absolute -bottom-8 -left-6 right-6 lg:-left-12 lg:-bottom-12 lg:right-8">
              <LiveLeaderboard />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
