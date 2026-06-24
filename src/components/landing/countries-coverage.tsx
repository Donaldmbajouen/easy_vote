"use client"

import { useRef, useEffect, useState } from "react"
import { Globe, DollarSign, Banknote, Landmark, Smartphone, CheckCircle2, MapPin } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface Country {
  name: string
  flag: string
  currency: string
  currencySymbol: string
  region: string
  methods: string[]
}

const countries: Country[] = [
  { name: "Cameroun", flag: "🇨🇲", currency: "XAF", currencySymbol: "FCFA", region: "Afrique Centrale", methods: ["Orange Money", "MTN Money", "Carte bancaire"] },
  { name: "Cote d'Ivoire", flag: "🇨🇮", currency: "XOF", currencySymbol: "FCFA", region: "Afrique de l'Ouest", methods: ["Orange Money", "Wave", "MTN Money"] },
  { name: "Senegal", flag: "🇸🇳", currency: "XOF", currencySymbol: "FCFA", region: "Afrique de l'Ouest", methods: ["Wave", "Orange Money", "Free Money"] },
  { name: "Gabon", flag: "🇬🇦", currency: "XAF", currencySymbol: "FCFA", region: "Afrique Centrale", methods: ["Airtel Money", "Moov Money", "Carte bancaire"] },
  { name: "Congo (RDC)", flag: "🇨🇩", currency: "CDF", currencySymbol: "FC", region: "Afrique Centrale", methods: ["M-Pesa", "Orange Money", "Airtel Money"] },
  { name: "Mali", flag: "🇲🇱", currency: "XOF", currencySymbol: "FCFA", region: "Afrique de l'Ouest", methods: ["Orange Money", "Moov Money"] },
  { name: "Burkina Faso", flag: "🇧🇫", currency: "XOF", currencySymbol: "FCFA", region: "Afrique de l'Ouest", methods: ["Orange Money", "Moov Money"] },
  { name: "Togo", flag: "🇹🇬", currency: "XOF", currencySymbol: "FCFA", region: "Afrique de l'Ouest", methods: ["T-Money", "Flooz"] },
  { name: "Benin", flag: "🇧🇯", currency: "XOF", currencySymbol: "FCFA", region: "Afrique de l'Ouest", methods: ["MTN Money", "Moov Money"] },
  { name: "Guinee", flag: "🇬🇳", currency: "GNF", currencySymbol: "GNF", region: "Afrique de l'Ouest", methods: ["Orange Money", "MTN Money"] },
  { name: "France", flag: "🇫🇷", currency: "EUR", currencySymbol: "EUR", region: "Europe", methods: ["Carte bancaire", "NotchPay", "Virement"] },
  { name: "Belgique", flag: "🇧🇪", currency: "EUR", currencySymbol: "EUR", region: "Europe", methods: ["Carte bancaire", "Bancontact"] },
  { name: "Canada", flag: "🇨🇦", currency: "CAD", currencySymbol: "CAD", region: "Amerique", methods: ["Carte bancaire", "NotchPay"] },
  { name: "Suisse", flag: "🇨🇭", currency: "CHF", currencySymbol: "CHF", region: "Europe", methods: ["Carte bancaire", "TWINT"] },
  { name: "USA", flag: "🇺🇸", currency: "USD", currencySymbol: "USD", region: "Amerique", methods: ["Carte bancaire", "NotchPay"] },
  { name: "Nigeria", flag: "🇳🇬", currency: "NGN", currencySymbol: "NGN", region: "Afrique de l'Ouest", methods: ["Carte bancaire", "Bank Transfer"] },
]

const regions = ["Tous", "Afrique Centrale", "Afrique de l'Ouest", "Europe", "Amerique"]

const currencies = [
  { code: "XAF / XOF", label: "Franc CFA", icon: Banknote, description: "Afrique Centrale & Ouest" },
  { code: "EUR", label: "Euro", icon: DollarSign, description: "Europe" },
  { code: "USD", label: "Dollar US", icon: DollarSign, description: "International" },
  { code: "CDF / GNF / NGN", label: "Devises locales", icon: Landmark, description: "Congo, Guinee, Nigeria" },
]

const payMethods = [
  { label: "Mobile Money", detail: "Orange, MTN, Wave, M-Pesa, Airtel...", icon: Smartphone },
  { label: "Cartes bancaires", detail: "Visa, Mastercard internationales", icon: Banknote },
  { label: "Portefeuilles", detail: "NotchPay, virements bancaires", icon: Landmark },
]

export function CountriesCoverage() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [activeRegion, setActiveRegion] = useState("Tous")
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null)

  const filteredCountries = activeRegion === "Tous"
    ? countries
    : countries.filter((c) => c.region === activeRegion)

  // Header animation
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-covheader]"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
      )
      gsap.fromTo(
        el.querySelectorAll("[data-covstat]"),
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: "back.out(1.4)", scrollTrigger: { trigger: el.querySelector("[data-covstats]"), start: "top 85%" } }
      )
      gsap.fromTo(
        el.querySelectorAll("[data-covcur]"),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: el.querySelector("[data-currencies]"), start: "top 85%" } }
      )
    }, el)
    return () => ctx.revert()
  }, [])

  // Animate country cards on filter
  useEffect(() => {
    if (!gridRef.current) return
    const cards = gridRef.current.querySelectorAll("[data-ccard]")
    gsap.fromTo(
      cards,
      { opacity: 0, y: 20, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.04, ease: "power3.out" }
    )
  }, [activeRegion])

  return (
    <section ref={sectionRef} id="couverture" className="bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <span data-covheader className="text-sm font-semibold uppercase tracking-wider text-primary">
            Couverture internationale
          </span>
          <h2 data-covheader className="mt-3 font-display text-3xl font-bold text-card-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">{"Disponible dans 16+ pays et devises"}</span>
          </h2>
          <p data-covheader className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {"Votarea couvre l'Afrique francophone, l'Europe, et l'Amerique du Nord avec les methodes de paiement locales de chaque marche."}
          </p>
        </div>

        {/* Stats bar */}
        <div data-covstats className="mx-auto mb-14 flex max-w-3xl flex-wrap items-center justify-center gap-6">
          {[
            { value: "16+", label: "Pays couverts", icon: Globe },
            { value: "8+", label: "Devises acceptees", icon: DollarSign },
            { value: "15+", label: "Moyens de paiement", icon: Smartphone },
          ].map((stat) => (
            <div
              data-covstat
              key={stat.label}
              className="flex items-center gap-3 rounded-2xl border border-border bg-background px-6 py-4 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-md hover:-translate-y-0.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Region filter tabs */}
        <div className="mx-auto mb-8 flex max-w-2xl flex-wrap items-center justify-center gap-2 rounded-2xl border border-border bg-secondary/50 p-1.5">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setActiveRegion(region)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                activeRegion === region
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "text-muted-foreground hover:bg-card hover:text-foreground"
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        {/* Countries grid */}
        <div ref={gridRef} className="mb-16 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredCountries.map((country) => (
            <div
              data-ccard
              key={country.name}
              onMouseEnter={() => setHoveredCountry(country.name)}
              onMouseLeave={() => setHoveredCountry(null)}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-background p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute -right-10 -top-10 h-20 w-20 rounded-full bg-primary/10 blur-2xl" />
              </div>

              <div className="mb-3 flex items-center gap-3">
                <span className="text-3xl leading-none">{country.flag}</span>
                <div className="flex-1">
                  <h3 className="font-display text-sm font-bold text-foreground">{country.name}</h3>
                  <p className="text-xs text-muted-foreground">{country.region}</p>
                </div>
                <span className="rounded-lg bg-accent/10 px-2.5 py-1 text-xs font-bold text-accent">
                  {country.currencySymbol}
                </span>
              </div>

              {/* Payment methods - show on hover */}
              <div className={`overflow-hidden transition-all duration-400 ${
                hoveredCountry === country.name ? "max-h-32 opacity-100 mt-2" : "max-h-0 opacity-0"
              }`}>
                <div className="border-t border-border pt-3">
                  <p className="mb-2 text-xs font-semibold text-muted-foreground">Methodes de paiement :</p>
                  <div className="flex flex-wrap gap-1.5">
                    {country.methods.map((method) => (
                      <span
                        key={method}
                        className="inline-flex items-center gap-1 rounded-lg bg-primary/5 px-2 py-1 text-xs text-primary"
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {method}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Currencies + Payment methods */}
        <div className="grid gap-8 lg:grid-cols-2" data-currencies>
          {/* Supported currencies */}
          <div data-covcur className="rounded-2xl border border-border bg-background p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10">
                <DollarSign className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">Devises supportees</h3>
                <p className="text-sm text-muted-foreground">Conversion automatique entre devises</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {currencies.map((cur) => (
                <div
                  key={cur.code}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:border-primary/20 hover:shadow-md hover:-translate-y-0.5"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/25">
                    <cur.icon className="h-5 w-5 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{cur.label}</p>
                    <p className="text-xs text-muted-foreground">{cur.code}</p>
                    <p className="text-xs text-muted-foreground">{cur.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment methods summary */}
          <div data-covcur className="rounded-2xl border border-border bg-background p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">Moyens de paiement</h3>
                <p className="text-sm text-muted-foreground">Adaptes a chaque marche local</p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {payMethods.map((pm) => (
                <div
                  key={pm.label}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/20 hover:shadow-md hover:-translate-y-0.5"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10 transition-all duration-300 group-hover:bg-accent group-hover:shadow-lg group-hover:shadow-accent/25">
                    <pm.icon className="h-6 w-6 text-accent transition-colors duration-300 group-hover:text-accent-foreground" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-foreground">{pm.label}</p>
                    <p className="text-sm text-muted-foreground">{pm.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-primary/5 px-5 py-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-primary">{"Nouveau :"}</span>
                {" Integration directe avec les operateurs Mobile Money pour des paiements instantanes sans intermediaire."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
