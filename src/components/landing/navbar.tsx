"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Link, useLocation } from "react-router-dom"
import { voterBrowseUrl } from "@/lib/contest-service"
import { organizerLoginUrl, organizerRegisterUrl } from "@/lib/organizer-app-url"
import { cn } from "@/lib/utils"
import gsap from "gsap"
import logoVotarea from "@/assets/logo_votarea.png"
import { useI18n } from "@/i18n/context"
// import { LanguageSwitcher } from "@/components/LanguageSwitcher"

const landingNavHrefs = [
  { key: "home", href: "/" },
  { key: "howItWorks", href: "/#comment-ca-marche" },
  { key: "features", href: "/#fonctionnalites" },
  { key: "pricing", href: "/#tarifs" },
  { key: "activeContests", href: "__vote_browse__" },
] as const

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href)
}

function resolveNavHref(href: string): string {
  if (href === "__vote_browse__") return voterBrowseUrl()
  return href
}

function NavLinkItem({
  href,
  label,
  onNavigate,
  className,
  style,
}: {
  href: string
  label: string
  onNavigate: (href: string) => void
  className: string
  style?: React.CSSProperties
}) {
  if (isExternalHref(href)) {
    return (
      <a href={href} className={className} style={style} onClick={() => onNavigate(href)}>
        {label}
      </a>
    )
  }

  return (
    <Link to={href} className={className} style={style} onClick={() => onNavigate(href)}>
      {label}
    </Link>
  )
}

export function Navbar() {
  const { t } = useI18n()
  const currentLinks = landingNavHrefs.map((link) => ({
    label: t(`nav.${link.key}`),
    href: resolveNavHref(link.href),
  }))
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLAnchorElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  // Ferme le menu si on passe en desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false) }
    window.addEventListener("resize", onResize, { passive: true })
    return () => window.removeEventListener("resize", onResize)
  }, [])

  // Bloque le scroll body quand menu mobile ouvert
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 })
    if (logoRef.current) {
      tl.fromTo(logoRef.current, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" })
    }
    if (linksRef.current) {
      tl.fromTo(
        linksRef.current.children,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "power3.out" },
        "-=0.3"
      )
    }
    if (ctaRef.current) {
      tl.fromTo(
        ctaRef.current.children,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.1, ease: "power3.out" },
        "-=0.2"
      )
    }
  }, [])

  const handleLinkClick = (href: string) => {
    setMobileOpen(false)
    if (isExternalHref(href)) return
    if (href === "/" && location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    const hashAt = href.indexOf("#")
    if (hashAt >= 0) {
      const id = href.slice(hashAt + 1)
      const element = document.getElementById(id)
      if (element) element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-border/60 bg-card/90 shadow-sm backdrop-blur-xl"
          : "bg-transparent backdrop-blur-sm"
      }`}
    >
      {/* Barre principale — 3 colonnes sur desktop */}
      <nav className="mx-auto flex items-center justify-between px-5 py-3 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-[1fr_auto_1fr] lg:gap-x-12 lg:px-10 lg:py-4">

        {/* ① Logo — colonne gauche */}
        <Link
          ref={logoRef as React.RefObject<HTMLAnchorElement>}
          to="/"
          className="flex items-center"
          onClick={() => handleLinkClick("/")}
        >
          <img
            src={logoVotarea}
            alt="Votarea"
            className="h-16 w-auto lg:h-[72px] transition-transform duration-300 hover:scale-105"
          />
        </Link>

        {/* ② Menu — colonne centrale (desktop uniquement) */}
        <div ref={linksRef} className="hidden items-center gap-6 xl:gap-9 lg:flex">
          {currentLinks.map((link) => {
            const active =
              link.href === "/"
                ? location.pathname === "/" && !location.hash
                : link.href.startsWith("/#") || link.href.startsWith("#")
                ? location.pathname === "/" &&
                  location.hash === (link.href.startsWith("#") ? link.href : link.href.substring(1))
                : location.pathname === link.href

            return (
              <NavLinkItem
                key={link.href}
                href={link.href}
                label={link.label}
                onNavigate={handleLinkClick}
                className={cn(
                  "relative whitespace-nowrap text-sm font-medium transition-colors duration-300 hover:text-foreground",
                  "after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:transition-all after:duration-300 hover:after:w-full",
                  active
                    ? "text-foreground after:w-full after:bg-primary"
                    : "text-muted-foreground after:w-0 after:bg-transparent"
                )}
              />
            )
          })}
        </div>

        {/* ③ CTA — colonne droite */}
        <div className="flex items-center justify-end">
          {/* Desktop */}
          <div ref={ctaRef} className="hidden items-center gap-3 lg:flex">
            {/* <LanguageSwitcher /> */}
            <Button
              asChild
              variant="outline"
              size="sm"
              className="hidden xl:inline-flex"
            >
              <a href={organizerLoginUrl()}>{t("common.login")}</a>
            </Button>
            <Button
              asChild
              size="sm"
              className="bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
            >
              <a href={organizerRegisterUrl()}>{t("common.createContest")}</a>
            </Button>
          </div>

          {/* Bouton hamburger — mobile/tablette */}
          <button
            className="relative z-50 flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-200 hover:bg-primary/10 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? t("common.closeMenu") : t("common.openMenu")}
            aria-expanded={mobileOpen}
          >
            <div className="relative h-5 w-5">
              <span className={`absolute left-0 block h-0.5 w-5 bg-foreground transition-all duration-300 ${mobileOpen ? "top-[9px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-[9px] block h-0.5 w-5 bg-foreground transition-all duration-300 ${mobileOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"}`} />
              <span className={`absolute left-0 block h-0.5 w-5 bg-foreground transition-all duration-300 ${mobileOpen ? "top-[9px] -rotate-45" : "top-[18px]"}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Menu déroulant mobile / tablette */}
      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${
          mobileOpen
            ? "max-h-[540px] border-t border-border opacity-100"
            : "max-h-0 border-t-0 opacity-0"
        } bg-card/95 backdrop-blur-xl`}
      >
        <div className="px-5 pb-7 pt-3 sm:px-6">

          {/* Liens nav */}
          <div className="flex flex-col gap-0.5">
            {currentLinks.map((link, i) => {
              const active =
                link.href === "/"
                  ? location.pathname === "/" && !location.hash
                  : link.href.startsWith("/#") || link.href.startsWith("#")
                  ? location.pathname === "/" &&
                    location.hash === (link.href.startsWith("#") ? link.href : link.href.substring(1))
                  : location.pathname === link.href

              return (
                <NavLinkItem
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  onNavigate={handleLinkClick}
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"
                  )}
                  style={{ transitionDelay: `${i * 40}ms` }}
                />
              )
            })}
          </div>

          {/* Séparateur + CTAs */}
          <div className="mt-4 border-t border-border pt-4">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
              {/* <LanguageSwitcher className="w-full justify-center sm:w-auto" /> */}
              <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:gap-2">
                <Button asChild variant="outline" size="sm" className="w-full sm:flex-1">
                  <a href={organizerLoginUrl()}>{t("common.login")}</a>
                </Button>
                <Button
                  asChild
                  size="sm"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:flex-1"
                >
                  <a href={organizerRegisterUrl()}>{t("common.createContest")}</a>
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </header>
  )
}
