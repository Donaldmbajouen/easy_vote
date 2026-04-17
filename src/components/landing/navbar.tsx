"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Link, useLocation } from "react-router-dom"
import { cn } from "@/lib/utils"
import { Menu, X, Vote } from "lucide-react"
import gsap from "gsap"

const navLinks = [
  { label: "Accueil", href: "/" },
  { label: "Comment ça marche", href: "/#comment-ca-marche" },
  { label: "Fonctionnalités", href: "/#fonctionnalites" },
  { label: "Tarifs", href: "/#tarifs" },
  { label: "Concours Actifs", href: "/concours" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLAnchorElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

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
    if (href === "/" && location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
          ? "border-b border-border/60 bg-card/90 shadow-sm backdrop-blur-xl"
          : "bg-transparent backdrop-blur-sm"
        }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link 
          ref={logoRef as any} 
          to="/" 
          className="flex items-center gap-2.5"
          onClick={() => handleLinkClick("/")}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/25 transition-transform duration-300 hover:scale-110">
            <Vote className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold text-foreground">Votechain</span>
        </Link>

        <div ref={linksRef} className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = link.href === "/" 
              ? location.pathname === "/" && !location.hash
              : link.href.startsWith("/#")
                ? location.pathname === "/" && location.hash === link.href.substring(1)
                : location.pathname === link.href

            return (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={cn(
                  "relative text-sm font-medium transition-colors duration-300 hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:transition-all after:duration-300 hover:after:w-full",
                  active 
                    ? "text-foreground after:w-full after:bg-primary" 
                    : "text-muted-foreground after:w-0 after:bg-transparent"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        <div ref={ctaRef} className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            Connexion
          </Button>
          <Button size="sm" className="bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5">
            Creer un concours
          </Button>
        </div>

        <button
          className="relative z-50 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <div className="relative h-6 w-6">
            <span className={`absolute left-0 block h-0.5 w-6 bg-foreground transition-all duration-300 ${mobileOpen ? "top-3 rotate-45" : "top-1"}`} />
            <span className={`absolute left-0 top-3 block h-0.5 w-6 bg-foreground transition-all duration-300 ${mobileOpen ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute left-0 block h-0.5 w-6 bg-foreground transition-all duration-300 ${mobileOpen ? "top-3 -rotate-45" : "top-5"}`} />
          </div>
        </button>
      </nav>

      <div
        className={`overflow-hidden border-t border-border bg-card/95 backdrop-blur-xl transition-all duration-500 md:hidden ${mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 border-t-0"
          }`}
      >
        <div className="flex flex-col gap-1 px-4 pb-6 pt-4">
          {navLinks.map((link, i) => {
            const active = link.href === "/" 
              ? location.pathname === "/" && !location.hash
              : link.href.startsWith("/#")
                ? location.pathname === "/" && location.hash === link.href.substring(1)
                : location.pathname === link.href

            return (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200",
                  active 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"
                )}
                style={{ transitionDelay: `${i * 50}ms` }}
                onClick={() => handleLinkClick(link.href)}
              >
                {link.label}
              </Link>
            )
          })}
          <div className="flex flex-col gap-2 pt-4">
            <Button variant="outline" size="sm" className="w-full">
              Connexion
            </Button>
            <Button size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Creer un concours
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
