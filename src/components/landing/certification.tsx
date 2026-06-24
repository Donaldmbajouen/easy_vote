"use client"

import { useRef, useEffect } from "react"
import { BadgeCheck, FileCheck, ShieldCheck, Lock, Eye, Server } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useI18n } from "@/i18n/context"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const stepIcons = [FileCheck, ShieldCheck, BadgeCheck] as const
const securityIcons = [Lock, Eye, Server] as const

export function Certification() {
  const { t } = useI18n()
  const sectionRef = useRef<HTMLElement>(null)

  const steps = [0, 1, 2].map((i) => ({
    icon: stepIcons[i],
    title: t(`certification.steps.${i}.title`),
    description: t(`certification.steps.${i}.description`),
  }))

  const securityItems = [0, 1, 2].map((i) => ({
    icon: securityIcons[i],
    title: t(`certification.security.${i}.title`),
    description: t(`certification.security.${i}.description`),
  }))

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-cert]"),
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="certification"
      className="bg-muted/30 pt-24 pb-12 lg:pt-32 lg:pb-16 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span
            data-cert
            className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary"
          >
            <BadgeCheck className="h-4 w-4" />
            {t("certification.badge")}
          </span>
          <h2
            data-cert
            className="mt-4 font-display text-3xl font-bold text-foreground md:text-4xl lg:text-5xl"
          >
            {t("certification.title")}
          </h2>
          <p data-cert className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {t("certification.subtitle")}
          </p>
        </div>

        <div
          data-cert
          className="rounded-3xl border border-primary/15 bg-gradient-to-br from-primary/[0.06] to-background p-8 lg:p-10"
        >
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-bold text-foreground">
              {t("certification.securityTitle")}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {t("certification.securityIntro")}
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {securityItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border/80 bg-background/80 p-5"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <p data-cert className="mt-8 text-sm text-muted-foreground border-t border-border/60 pt-6">
            {t("certification.footerNote")}
          </p>
        </div>
      </div>
    </section>
  )
}
