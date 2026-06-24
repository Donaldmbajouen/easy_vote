"use client"

import { useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { organizerRegisterUrl } from "@/lib/organizer-app-url"
import { ArrowRight, Sparkles } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

// ─── Avatar animé : s'impatiente → regarde montre → sourit → pointe droite ──

function CtaAvatar() {
  const bodyRef        = useRef<SVGGElement>(null)
  const armLRef        = useRef<SVGGElement>(null)
  const forearmLRef    = useRef<SVGGElement>(null)
  const armRRef        = useRef<SVGGElement>(null)
  const forearmRRef    = useRef<SVGGElement>(null)
  const thighRRef      = useRef<SVGGElement>(null)
  const calfRRef       = useRef<SVGGElement>(null)
  const headRef        = useRef<SVGGElement>(null)
  const browLRef       = useRef<SVGGElement>(null)
  const browRRef       = useRef<SVGGElement>(null)
  const mouthNRef      = useRef<SVGPathElement>(null)
  const mouthSRef      = useRef<SVGPathElement>(null)
  const cheekLRef      = useRef<SVGCircleElement>(null)
  const cheekRRef      = useRef<SVGCircleElement>(null)
  const rafRef         = useRef<number>(0)
  const t0Ref          = useRef<number>(0)

  useEffect(() => {
    t0Ref.current = performance.now()

    const ease    = (t: number) => t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t+2, 2)/2
    const clamp01 = (t: number) => t < 0 ? 0 : t > 1 ? 1 : t
    const env = (x: number, a: number, b: number, c: number, d: number) => {
      if (x < a || x > d) return 0
      if (x < b) return (x - a) / (b - a)
      if (x > c) return 1 - (x - c) / (d - c)
      return 1
    }

    // Keyframes : [ms, auL, afL, auR, afR, head, smile, brow]
    const KF = [
      { t:    0, auL:  0, afL:    0, auR:   0, afR:   0, head:  0, smile: 0, brow: 0 },
      { t:  700, auL: 34, afL: -112, auR: -34, afR: 112, head:  0, smile: 0, brow: 0 },
      { t: 2000, auL: 34, afL: -112, auR: -34, afR: 112, head:  0, smile: 0, brow: 0 },
      { t: 2700, auL: 34, afL: -112, auR: -46, afR:-104, head:  9, smile: 0, brow: 0 },
      { t: 3150, auL: 34, afL: -112, auR: -46, afR:-104, head:  9, smile: 0, brow: 0 },
      { t: 3750, auL:  4, afL:    6, auR: -18, afR: -28, head: -3, smile: 1, brow: 6 },
      { t: 4550, auL:  4, afL:    6, auR: -79, afR: -12, head:  4, smile: 1, brow: 5 },
      { t: 5850, auL:  4, afL:    6, auR: -79, afR: -12, head:  4, smile: 1, brow: 5 },
      { t: 6400, auL:  0, afL:    0, auR:   0, afR:   0, head:  0, smile: 0, brow: 0 },
    ] as const

    const CYCLE = 6400

    const frame = (now: number) => {
      const ts      = (now - t0Ref.current) / 1000
      const elapsed = (now - t0Ref.current)
      const ms      = elapsed % CYCLE

      // Interpoler entre keyframes
      let i = 0
      while (i < KF.length - 1 && ms > KF[i + 1].t) i++
      const a  = KF[i]
      const b  = KF[Math.min(i + 1, KF.length - 1)]
      const sp = Math.max(1, b.t - a.t)
      const p  = ease(clamp01((ms - a.t) / sp))
      const L  = (k: keyof typeof a) => (a[k] as number) + ((b[k] as number) - (a[k] as number)) * p

      const auL = L("auL"), afL = L("afL"), auR = L("auR"), afR = L("afR")
      let   head = L("head")
      const smile = L("smile"), brow = L("brow")

      // Respiration
      const breathe = Math.sin(ts * 1.7) * 1.3

      // Tapotement de pied impatient (0.7s → 2.0s)
      const tapEnv = env(ms, 720, 950, 1750, 2000)
      const tap    = tapEnv * 9 * Math.max(0, Math.sin(ms / 52))
      const thR    = -tap * 0.35
      const caR    =  tap

      // Balancement impatient
      head += env(ms, 700, 950, 1750, 2000) * 1.2 * Math.sin(ms / 300)

      if (bodyRef.current)     bodyRef.current.style.transform     = `translateY(${breathe.toFixed(2)}px)`
      if (armLRef.current)     armLRef.current.style.transform     = `rotate(${auL.toFixed(2)}deg)`
      if (forearmLRef.current) forearmLRef.current.style.transform = `rotate(${afL.toFixed(2)}deg)`
      if (armRRef.current)     armRRef.current.style.transform     = `rotate(${auR.toFixed(2)}deg)`
      if (forearmRRef.current) forearmRRef.current.style.transform = `rotate(${afR.toFixed(2)}deg)`
      if (thighRRef.current)   thighRRef.current.style.transform   = `rotate(${thR.toFixed(2)}deg)`
      if (calfRRef.current)    calfRRef.current.style.transform    = `rotate(${caR.toFixed(2)}deg)`
      if (headRef.current)     headRef.current.style.transform     = `rotate(${head.toFixed(2)}deg)`
      if (browLRef.current)    browLRef.current.style.transform    = `translateY(${(-brow).toFixed(2)}px) rotate(${(-brow*0.6).toFixed(2)}deg)`
      if (browRRef.current)    browRRef.current.style.transform    = `translateY(${(-brow).toFixed(2)}px) rotate(${(brow*0.6).toFixed(2)}deg)`

      if (mouthNRef.current)  mouthNRef.current.style.opacity  = (1 - smile).toFixed(3)
      if (mouthSRef.current)  mouthSRef.current.style.opacity  = smile.toFixed(3)
      if (cheekLRef.current)  cheekLRef.current.style.opacity  = (smile * 0.7).toFixed(3)
      if (cheekRRef.current)  cheekRRef.current.style.opacity  = (smile * 0.7).toFixed(3)

      rafRef.current = requestAnimationFrame(frame)
    }

    rafRef.current = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="495 150 235 415"
      className="h-auto w-full max-w-[200px] lg:max-w-[260px] overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ctaShirt" x1="0" y1="250" x2="0" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#19C95C"/><stop offset="1" stopColor="#0AA547"/>
        </linearGradient>
      </defs>

      <ellipse cx="600" cy="528" rx="78" ry="13" fill="#000" opacity="0.12"/>

      <g ref={bodyRef}>
        {/* Jambes */}
        <g style={{ transformBox: "view-box", transformOrigin: "589px 384px" }}>
          <rect x="578" y="383" width="23" height="70" rx="11.5" fill="#2E343A"/>
          <g style={{ transformBox: "view-box", transformOrigin: "589px 449px" }}>
            <rect x="580" y="447" width="20" height="64" rx="10" fill="#262C31"/>
            <path d="M581 506 q-5 15 13 16 l16 0 q7 0 7 -8 l0 -6 q-18 -3 -36 -2 z" fill="#15181B"/>
          </g>
        </g>
        <g ref={thighRRef} style={{ transformBox: "view-box", transformOrigin: "611px 384px" }}>
          <rect x="599" y="383" width="23" height="70" rx="11.5" fill="#22272C"/>
          <g ref={calfRRef} style={{ transformBox: "view-box", transformOrigin: "611px 449px" }}>
            <rect x="601" y="447" width="20" height="64" rx="10" fill="#1B2024"/>
            <path d="M602 506 q-5 15 13 16 l16 0 q7 0 7 -8 l0 -6 q-18 -3 -36 -2 z" fill="#101315"/>
          </g>
        </g>

        {/* Bras gauche (derrière) */}
        <g ref={armLRef} style={{ transformBox: "view-box", transformOrigin: "565px 262px" }}>
          <rect x="556" y="260" width="19" height="52" rx="9.5" fill="#0e9f44"/>
          <g ref={forearmLRef} style={{ transformBox: "view-box", transformOrigin: "565px 311px" }}>
            <rect x="558" y="309" width="15" height="46" rx="7.5" fill="#E9B58C"/>
            <circle cx="565" cy="358" r="11" fill="#EFC097"/>
          </g>
        </g>

        {/* Torse */}
        <path d="M566 272 q-5 -22 34 -22 q39 0 34 22 l6 116 q2 13 -13 13 l-54 0 q-15 0 -13 -13 z" fill="url(#ctaShirt)"/>
        <path d="M584 251 l16 17 l16 -17 q-16 -8 -32 0 z" fill="#0b8f3d"/>

        {/* Bras droit (devant) — montre + pointage */}
        <g ref={armRRef} style={{ transformBox: "view-box", transformOrigin: "635px 262px" }}>
          <rect x="626" y="260" width="19" height="52" rx="9.5" fill="#0AA547"/>
          <g ref={forearmRRef} style={{ transformBox: "view-box", transformOrigin: "635px 311px" }}>
            <rect x="628" y="309" width="15" height="46" rx="7.5" fill="#EFC097"/>
            {/* Montre */}
            <rect x="626" y="334" width="19" height="9" rx="2.5" fill="#1C1C1C"/>
            <circle cx="635" cy="338" r="5" fill="#0AA547"/>
            <circle cx="635" cy="358" r="11" fill="#F0C29A"/>
          </g>
        </g>

        {/* Tête */}
        <g ref={headRef} style={{ transformBox: "view-box", transformOrigin: "600px 232px" }}>
          <rect x="592" y="230" width="16" height="24" rx="7" fill="#E9B58C"/>
          <ellipse cx="600" cy="195" rx="35" ry="39" fill="#F0C29A"/>
          <circle cx="566" cy="198" r="7" fill="#E9B58C"/>
          <circle cx="634" cy="198" r="7" fill="#E9B58C"/>
          {/* Cheveux */}
          <path d="M563 188 q-4 -44 37 -46 q41 2 37 46 q-10 -20 -37 -18 q-27 -2 -37 18 z" fill="#3A2E26"/>
          <path d="M563 190 q6 -16 20 -18 q-10 10 -8 22 q-9 -1 -12 -4 z" fill="#2C231C"/>
          {/* Sourcils */}
          <g ref={browLRef} style={{ transformBox: "view-box", transformOrigin: "585px 182px" }}>
            <rect x="578" y="180" width="15" height="4" rx="2" fill="#3A2E26"/>
          </g>
          <g ref={browRRef} style={{ transformBox: "view-box", transformOrigin: "614px 182px" }}>
            <rect x="607" y="180" width="15" height="4" rx="2" fill="#3A2E26"/>
          </g>
          {/* Yeux */}
          <ellipse cx="586" cy="192" rx="4.6" ry="5.4" fill="#2B2B2B"/>
          <ellipse cx="614" cy="192" rx="4.6" ry="5.4" fill="#2B2B2B"/>
          <circle cx="587.4" cy="190.4" r="1.5" fill="#fff"/>
          <circle cx="615.4" cy="190.4" r="1.5" fill="#fff"/>
          {/* Nez */}
          <path d="M600 198 l-3 9 l5 0" fill="none" stroke="#D9A077" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
          {/* Bouche neutre / sourire */}
          <path ref={mouthNRef} d="M591 216 q9 3 18 0" fill="none" stroke="#9B5C46" strokeWidth="3" strokeLinecap="round"/>
          <path ref={mouthSRef} d="M588 213 q12 16 24 0 q-12 6 -24 0 z" fill="#9B3B36" stroke="#9B3B36" strokeWidth="2" strokeLinejoin="round" opacity="0"/>
          {/* Joues */}
          <circle ref={cheekLRef} cx="575" cy="208" r="6" fill="#F2A6A0" opacity="0"/>
          <circle ref={cheekRRef} cx="625" cy="208" r="6" fill="#F2A6A0" opacity="0"/>
        </g>
      </g>
    </svg>
  )
}

// ─── Section CTA ──────────────────────────────────────────────────────────────

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-cta]"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
      )

      const sparkles = el.querySelectorAll("[data-sparkle]")
      sparkles.forEach((s, i) => {
        gsap.to(s, {
          y: "random(-25, 25)", x: "random(-20, 20)", rotation: "random(-15, 15)",
          duration: "random(3, 5)", repeat: -1, yoyo: true, ease: "sine.inOut", delay: i * 0.8,
        })
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-primary py-24 lg:py-32">
      {/* Arrière-plan */}
      <div className="absolute inset-0 -z-0 overflow-hidden">
        <div className="absolute -right-1/4 -top-1/2 h-[500px] w-[500px] rounded-full bg-background/5 blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Étincelles */}
      <Sparkles data-sparkle className="absolute left-[8%] top-[20%] h-6 w-6 text-primary-foreground/20" />
      <Sparkles data-sparkle className="absolute right-[12%] top-[28%] h-5 w-5 text-primary-foreground/15" />
      <Sparkles data-sparkle className="absolute left-[22%] bottom-[18%] h-4 w-4 text-primary-foreground/20" />
      <Sparkles data-sparkle className="absolute right-[28%] bottom-[22%] h-6 w-6 text-primary-foreground/10" />

      {/* Contenu principal : avatar gauche + texte droite */}
      <div className="relative z-10 mx-auto flex max-w-5xl items-end justify-center gap-0 px-4 lg:items-center lg:gap-10 lg:px-8">

        {/* Avatar — visible dès lg, caché sur mobile */}
        <div
          data-cta
          className="hidden shrink-0 lg:flex lg:items-end lg:self-end"
          style={{ marginBottom: "-1px" }}
        >
          <CtaAvatar />
        </div>

        {/* Texte + bouton */}
        <div className="flex-1 text-center lg:text-left">
          <div data-cta className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
            <span className="text-sm font-semibold text-primary-foreground">Commencez gratuitement</span>
          </div>

          <h2 data-cta className="font-display text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">{"Lancez votre competition des aujourd'hui"}</span>
          </h2>

          <p data-cta className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80 lg:mx-0">
            {"Creez votre competition en quelques minutes et commencez a collecter des votes. Aucune competence technique requise, aucune carte bancaire."}
          </p>

          <div data-cta className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:items-start lg:justify-start">
            <Button
              asChild
              size="lg"
              className="group bg-background text-foreground shadow-2xl transition-all duration-300 hover:bg-background/90 hover:-translate-y-0.5"
            >
              <a href={organizerRegisterUrl()} className="inline-flex items-center">
                {"Creer ma competition"}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Button>
          </div>

          <p data-cta className="mt-8 text-sm text-primary-foreground/50">
            {"Rejoint par plus de 1 200 organisateurs en Afrique et dans le monde"}
          </p>
        </div>
      </div>
    </section>
  )
}
