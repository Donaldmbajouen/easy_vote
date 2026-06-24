"use client"

import { useRef, useEffect, useState } from "react"
import { Trophy, Users, Calendar } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { voterCompetitionUrl, voterBrowseUrl } from "@/lib/contest-service"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const API_URL =
  (import.meta.env.VITE_API_URL as string) || "http://localhost:8000/api/v1"

interface PastComp {
  id: string
  name: string
  slug: string
  organization_name: string
  ends_at: string
  total_votes: number
  theme: { banner_url?: string; primary_color?: string } | null
  category: { name: string; icon?: string }
  is_certified: boolean
}

async function fetchPastCompetitions(): Promise<PastComp[]> {
  try {
    const res = await fetch(`${API_URL}/public/competitions/past`)
    if (!res.ok) return []
    const data = await res.json()
    return (data as PastComp[]).slice(0, 8)
  } catch {
    return []
  }
}

function formatYear(iso: string) {
  return new Date(iso).getFullYear()
}

function totalVotesLabel(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(".0", "")}k votes`
  return `${n} votes`
}

export function PastCompetitions() {
  const sectionRef = useRef<HTMLElement>(null)
  const [comps, setComps] = useState<PastComp[]>([])

  useEffect(() => {
    fetchPastCompetitions().then(setComps)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el || comps.length === 0) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-pcheader]"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
      )
      gsap.fromTo(
        el.querySelectorAll("[data-pccard]"),
        { opacity: 0, y: 24, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: el.querySelector("[data-pc-grid]"), start: "top 80%" } }
      )
    }, el)

    return () => ctx.revert()
  }, [comps])

  if (comps.length === 0) return null

  return (
    <section ref={sectionRef} className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span data-pcheader className="text-sm font-semibold uppercase tracking-wider text-primary">
            Ils nous font confiance
          </span>
          <h2 data-pcheader className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl">
            <span className="text-balance">Competitions deja organisees</span>
          </h2>
          <p data-pcheader className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Des organisateurs qui ont choisi Votarea pour leurs evenements.
          </p>
        </div>

        <div data-pc-grid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {comps.map((comp) => {
            const accent = comp.theme?.primary_color ?? "#16a34a"
            const banner = comp.theme?.banner_url
            return (
              <a
                data-pccard
                key={comp.id}
                href={voterCompetitionUrl(comp.slug)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
              >
                {/* Banner */}
                <div
                  className="relative h-32 w-full overflow-hidden"
                  style={{ backgroundColor: accent + "22" }}
                >
                  {banner ? (
                    <img
                      src={banner}
                      alt=""
                      className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="text-5xl">{comp.category?.icon ?? "🏆"}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  {comp.is_certified && (
                    <span
                      className="absolute right-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                      style={{ backgroundColor: accent }}
                    >
                      ✓ Certifié
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {comp.category?.name}
                  </p>
                  <h3 className="mt-1 line-clamp-2 font-display text-sm font-bold text-foreground leading-snug">
                    {comp.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground truncate">{comp.organization_name}</p>

                  <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {totalVotesLabel(comp.total_votes)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatYear(comp.ends_at)}
                    </span>
                  </div>
                </div>
              </a>
            )
          })}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Et bien d&apos;autres encore —{" "}
          <a
            href={voterBrowseUrl()}
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            voir toutes les competitions
          </a>
        </p>
      </div>
    </section>
  )
}
