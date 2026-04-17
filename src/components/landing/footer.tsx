"use client"

import { useRef, useEffect } from "react"
import { Vote } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const footerLinks = {
  Produit: [
    { label: "Fonctionnalites", href: "#fonctionnalites" },
    { label: "Comment ca marche", href: "#comment-ca-marche" },
    { label: "Cas d'usage", href: "#cas-usage" },
    { label: "Tarifs", href: "#tarifs" },
    { label: "API & Integrations", href: "#" },
  ],
  Entreprise: [
    { label: "A propos", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Carrieres", href: "#" },
    { label: "Partenaires", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Legal: [
    { label: "Conditions d'utilisation", href: "#" },
    { label: "Politique de confidentialite", href: "#" },
    { label: "Mentions legales", href: "#" },
    { label: "Securite", href: "#" },
    { label: "RGPD", href: "#" },
  ],
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = footerRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-foot]"),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 95%" } }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div data-foot>
            <a href="#" className="group flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/25 transition-transform duration-300 group-hover:scale-110">
                <Vote className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold text-foreground">Votechain</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {"La plateforme SaaS professionnelle pour creer et gerer des concours de votes en ligne. Paiements securises, resultats en temps reel."}
            </p>
            <div className="mt-6 flex items-center gap-4">
              {["Twitter", "LinkedIn", "Facebook", "Instagram"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-muted-foreground transition-all duration-300 hover:bg-primary/10 hover:text-primary hover:scale-110"
                  aria-label={social}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} data-foot>
              <h4 className="font-display text-sm font-bold text-card-foreground">{heading}</h4>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-all duration-200 hover:text-primary hover:translate-x-0.5 inline-block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div data-foot className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            {"© 2026 VotePro. Tous droits reserves."}
          </p>
          <p className="text-xs text-muted-foreground">
            {"Fait avec soin pour les organisateurs du monde entier."}
          </p>
        </div>
      </div>
    </footer>
  )
}
