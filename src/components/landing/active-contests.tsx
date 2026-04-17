"use client"

import { useRef, useEffect, useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  Crown,
  Music,
  UtensilsCrossed,
  Camera,
  Shirt,
  Flame,
  Clock,
  Users,
  TrendingUp,
  Vote,
  Eye,
  ChevronDown,
  ArrowRight,
  Sparkles,
  type LucideIcon,
} from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

type ContestStatus = "active" | "hot" | "ending"

interface Contest {
  id: string
  title: string
  organizer: string
  image: string
  category: string
  categoryIcon: LucideIcon
  totalVotes: number
  candidates: number
  daysLeft: number
  prizePool: string
  currency: string
  status: ContestStatus
  country: string
  flag: string
  progress: number
}

const contests: Contest[] = [
  {
    id: "1",
    title: "Miss Cameroun Digital 2026",
    organizer: "Events Pro Douala",
    image: "/images/contest-miss.jpg",
    category: "Beaute",
    categoryIcon: Crown,
    totalVotes: 12847,
    candidates: 24,
    daysLeft: 12,
    prizePool: "5 000 000",
    currency: "FCFA",
    status: "hot",
    country: "Cameroun",
    flag: "\u{1F1E8}\u{1F1F2}",
    progress: 72,
  },
  {
    id: "2",
    title: "Star Voice Abidjan",
    organizer: "Abidjan Culture",
    image: "/images/contest-talent.jpg",
    category: "Talent",
    categoryIcon: Music,
    totalVotes: 8421,
    candidates: 16,
    daysLeft: 5,
    prizePool: "3 000 000",
    currency: "FCFA",
    status: "ending",
    country: "Cote d'Ivoire",
    flag: "\u{1F1E8}\u{1F1EE}",
    progress: 89,
  },
  {
    id: "3",
    title: "Africa Dance Challenge",
    organizer: "Dance Africa TV",
    image: "/images/contest-dance.jpg",
    category: "Talent",
    categoryIcon: Music,
    totalVotes: 15234,
    candidates: 32,
    daysLeft: 18,
    prizePool: "2 500 000",
    currency: "FCFA",
    status: "active",
    country: "Senegal",
    flag: "\u{1F1F8}\u{1F1F3}",
    progress: 45,
  },
  {
    id: "4",
    title: "Fashion Week Douala",
    organizer: "DLA Fashion Hub",
    image: "/images/contest-fashion.jpg",
    category: "Mode",
    categoryIcon: Shirt,
    totalVotes: 6782,
    candidates: 20,
    daysLeft: 8,
    prizePool: "4 000 000",
    currency: "FCFA",
    status: "hot",
    country: "Cameroun",
    flag: "\u{1F1E8}\u{1F1F2}",
    progress: 65,
  },
  {
    id: "5",
    title: "Chef du Quartier - Saison 3",
    organizer: "Gastro Cameroun",
    image: "/images/contest-cooking.jpg",
    category: "Cuisine",
    categoryIcon: UtensilsCrossed,
    totalVotes: 4215,
    candidates: 12,
    daysLeft: 22,
    prizePool: "1 500 000",
    currency: "FCFA",
    status: "active",
    country: "Cameroun",
    flag: "\u{1F1E8}\u{1F1F2}",
    progress: 30,
  },
  {
    id: "6",
    title: "Photo Award Dakar 2026",
    organizer: "Dakar Art Gallery",
    image: "/images/contest-photo.jpg",
    category: "Photo",
    categoryIcon: Camera,
    totalVotes: 3156,
    candidates: 45,
    daysLeft: 3,
    prizePool: "2 000 000",
    currency: "FCFA",
    status: "ending",
    country: "Senegal",
    flag: "\u{1F1F8}\u{1F1F3}",
    progress: 94,
  },
]

const categoryFilters = [
  { label: "Tous", value: "all", icon: Sparkles },
  { label: "Beaute", value: "Beaute", icon: Crown },
  { label: "Talent", value: "Talent", icon: Music },
  { label: "Mode", value: "Mode", icon: Shirt },
  { label: "Cuisine", value: "Cuisine", icon: UtensilsCrossed },
  { label: "Photo", value: "Photo", icon: Camera },
]

type SortOption = "popular" | "ending" | "newest" | "votes"
const sortOptions: { label: string; value: SortOption }[] = [
  { label: "Les plus populaires", value: "popular" },
  { label: "Se terminent bientot", value: "ending" },
  { label: "Plus de votes", value: "votes" },
  { label: "Les plus recents", value: "newest" },
]

function StatusBadge({ status }: { status: ContestStatus }) {
  const styles = {
    active: "bg-primary/10 text-primary",
    hot: "bg-destructive/10 text-destructive",
    ending: "bg-accent/10 text-accent",
  }
  const labels = { active: "En cours", hot: "Populaire", ending: "Bientot fini" }
  const icons = { active: Vote, hot: Flame, ending: Clock }
  const Icon = icons[status]

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${styles[status]}`}>
      <Icon className="h-3 w-3" />
      {labels[status]}
    </span>
  )
}

function ContestCard({ contest }: { contest: Contest }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      data-contest
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-400 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1.5"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={contest.image}
          alt={contest.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />

        {/* Top badges */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
          <StatusBadge status={contest.status} />
          <span className="rounded-full bg-card/90 px-2.5 py-1 text-xs font-medium text-card-foreground backdrop-blur-sm">
            {contest.flag} {contest.country}
          </span>
        </div>

        {/* Bottom overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-display text-lg font-bold leading-tight text-background">{contest.title}</h3>
          <p className="mt-1 text-xs text-background/70">{"par "}{contest.organizer}</p>
        </div>

        {/* Hover overlay - vote button */}
        <div className={`absolute inset-0 flex items-center justify-center bg-foreground/40 backdrop-blur-sm transition-all duration-400 ${
          isHovered ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}>
          <Button className="bg-primary text-primary-foreground shadow-2xl shadow-primary/40 transition-transform duration-300 hover:scale-105">
            <Vote className="mr-2 h-4 w-4" />
            Voter maintenant
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Category + prize */}
        <div className="mb-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-primary/5 px-2.5 py-1 text-xs font-semibold text-primary">
            <contest.categoryIcon className="h-3.5 w-3.5" />
            {contest.category}
          </span>
          <span className="text-xs font-bold text-accent">{contest.prizePool} {contest.currency}</span>
        </div>

        {/* Stats row */}
        <div className="mb-4 grid grid-cols-3 gap-3">
          <div className="text-center">
            <p className="font-display text-base font-bold tabular-nums text-foreground">{contest.totalVotes.toLocaleString("fr-FR")}</p>
            <p className="text-xs text-muted-foreground">Votes</p>
          </div>
          <div className="text-center">
            <p className="font-display text-base font-bold tabular-nums text-foreground">{contest.candidates}</p>
            <p className="text-xs text-muted-foreground">Candidats</p>
          </div>
          <div className="text-center">
            <p className={`font-display text-base font-bold tabular-nums ${contest.daysLeft <= 5 ? "text-destructive" : "text-foreground"}`}>{contest.daysLeft}j</p>
            <p className="text-xs text-muted-foreground">Restants</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-2">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Progression</span>
            <span className="text-xs font-bold text-primary">{contest.progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-secondary">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                contest.status === "ending"
                  ? "bg-accent"
                  : contest.status === "hot"
                  ? "bg-destructive"
                  : "bg-primary"
              }`}
              style={{ width: `${contest.progress}%` }}
            />
          </div>
        </div>

        {/* Action footer */}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {(contest.totalVotes * 3).toLocaleString("fr-FR")} vues
            </span>
            <span className="flex items-center gap-1">
              <TrendingUp className="h-3.5 w-3.5 text-primary" />
              +{Math.floor(contest.totalVotes * 0.05)}/h
            </span>
          </div>
          <button className="flex items-center gap-1 text-xs font-semibold text-primary transition-all duration-200 hover:gap-2">
            Voir
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export function ActiveContests({ hideHeader = false }: { hideHeader?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")
  const [sort, setSort] = useState<SortOption>("popular")
  const [showSort, setShowSort] = useState(false)
  const [visibleCount, setVisibleCount] = useState(6)

  const filtered = useMemo(() => {
    let result = [...contests]

    // Search
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.organizer.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.country.toLowerCase().includes(q)
      )
    }

    // Category
    if (category !== "all") {
      result = result.filter((c) => c.category === category)
    }

    // Sort
    switch (sort) {
      case "popular":
        result.sort((a, b) => b.totalVotes - a.totalVotes)
        break
      case "ending":
        result.sort((a, b) => a.daysLeft - b.daysLeft)
        break
      case "votes":
        result.sort((a, b) => b.totalVotes - a.totalVotes)
        break
      case "newest":
        result.sort((a, b) => b.daysLeft - a.daysLeft)
        break
    }

    return result
  }, [search, category, sort])

  const visibleContests = filtered.slice(0, visibleCount)

  // Header GSAP
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-acheader]"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
      )
    }, el)
    return () => ctx.revert()
  }, [])

  // Animate cards on filter/sort/search
  useEffect(() => {
    if (!gridRef.current) return
    const cards = gridRef.current.querySelectorAll("[data-contest]")
    gsap.fromTo(
      cards,
      { opacity: 0, y: 25, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.07, ease: "power3.out" }
    )
  }, [category, sort, search, visibleCount])

  return (
    <section ref={sectionRef} id="concours" className={cn("bg-background py-24 lg:py-32", hideHeader && "py-0 lg:py-0 bg-transparent")}>
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {!hideHeader && (
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <span data-acheader className="text-sm font-semibold uppercase tracking-wider text-primary">
              Concours en cours
            </span>
            <h2 data-acheader className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
              <span className="text-balance">{"Votez pour vos favoris maintenant"}</span>
            </h2>
            <p data-acheader className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {"Decouvrez les concours actifs et soutenez vos candidats preferes en un clic."}
            </p>
          </div>
        )}

        {/* Live stats ticker */}
        <div data-acheader className="mx-auto mb-10 flex max-w-xl items-center justify-center gap-6 rounded-2xl border border-primary/20 bg-primary/5 px-6 py-3">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span className="text-xs font-bold text-primary">LIVE</span>
          </span>
          <span className="text-sm text-muted-foreground">
            <strong className="font-display text-foreground">{contests.length}</strong> concours actifs
          </span>
          <span className="hidden text-sm text-muted-foreground sm:inline">
            <strong className="font-display text-foreground">
              {contests.reduce((a, c) => a + c.totalVotes, 0).toLocaleString("fr-FR")}
            </strong> votes au total
          </span>
        </div>

        {/* Search + Filter bar */}
        <div data-acheader className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un concours, organisateur, pays..."
              className="w-full rounded-xl border border-border bg-card py-3 pl-11 pr-4 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-muted-foreground focus:border-primary/50 focus:ring-2 focus:ring-primary/20 focus:shadow-lg focus:shadow-primary/5"
            />
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setShowSort(!showSort)}
                className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:border-primary/30 hover:shadow-md"
              >
                <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
                <span className="hidden sm:inline">Trier :</span>
                <span className="text-primary">{sortOptions.find((s) => s.value === sort)?.label}</span>
                <ChevronDown className={`h-3.5 w-3.5 text-muted-foreground transition-transform duration-300 ${showSort ? "rotate-180" : ""}`} />
              </button>

              {showSort && (
                <div className="absolute right-0 top-full z-20 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-foreground/10">
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => { setSort(option.value); setShowSort(false) }}
                      className={`flex w-full items-center gap-2 px-4 py-3 text-sm transition-all duration-200 ${
                        sort === option.value
                          ? "bg-primary/5 font-semibold text-primary"
                          : "text-foreground hover:bg-secondary"
                      }`}
                    >
                      {sort === option.value && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span className="hidden items-center gap-1.5 text-sm text-muted-foreground lg:flex">
              <SlidersHorizontal className="h-4 w-4" />
              {filtered.length} resultat{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {/* Category filter pills */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {categoryFilters.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                category === cat.value
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "border border-border bg-card text-muted-foreground hover:border-primary/20 hover:text-foreground hover:shadow-sm"
              }`}
            >
              <cat.icon className="h-4 w-4" />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Contest grid */}
        {visibleContests.length > 0 ? (
          <div ref={gridRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleContests.map((contest) => (
              <ContestCard key={contest.id} contest={contest} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
              <Search className="h-7 w-7 text-muted-foreground" />
            </div>
            <h3 className="font-display text-lg font-bold text-foreground">Aucun concours trouve</h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              {"Essayez de modifier vos filtres ou termes de recherche pour trouver ce que vous cherchez."}
            </p>
            <Button
              variant="outline"
              className="mt-6"
              onClick={() => { setSearch(""); setCategory("all") }}
            >
              Reinitialiser les filtres
            </Button>
          </div>
        )}

        {/* Load more */}
        {visibleCount < filtered.length && (
          <div className="mt-12 flex justify-center">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="group border-primary/20 text-primary transition-all duration-300 hover:bg-primary/5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
            >
              {"Voir plus de concours"}
              <ChevronDown className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </Button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-2xl border border-primary/20 bg-primary/[0.03] p-8 sm:flex-row">
          <div>
            <h3 className="font-display text-lg font-bold text-foreground">
              {"Vous etes organisateur ?"}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {"Lancez votre propre concours et commencez a collecter des votes des maintenant."}
            </p>
          </div>
          <Button className="group flex-shrink-0 bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5">
            {"Creer un concours"}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}
