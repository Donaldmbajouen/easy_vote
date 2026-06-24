import { useEffect, useRef } from "react"

interface Props {
  onDone: () => void
}

export function SplashScreen({ onDone }: Props) {
  const rafRef = useRef<number>(0)
  const loopRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => play(), 120)
    return () => {
      clearTimeout(timer)
      clearTimeout(loopRef.current ?? undefined)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  function play() {
    const $ = (id: string) => document.getElementById(id)
    const vStroke  = $('sp-vDrawStroke') as SVGPathElement | null
    const pen      = $('sp-vPen')        as SVGPathElement | null
    const person   = $('sp-person')      as SVGGElement   | null
    const word     = $('sp-wordmark')    as SVGGElement   | null
    const rect     = $('sp-wordClipRect')as SVGRectElement| null
    const shadow   = $('sp-iconShadow')  as SVGEllipseElement | null
    const overlay  = $('sp-overlay')
    if (!vStroke || !overlay) return

    const L = vStroke.getTotalLength()
    const s = 1

    vStroke.style.strokeDasharray  = String(L)
    vStroke.style.strokeDashoffset = String(L)
    if (pen)    { pen.style.strokeDasharray = String(L); pen.style.strokeDashoffset = String(L); pen.style.opacity = '1' }
    if (person) person.style.opacity = '0'
    if (word)   word.style.opacity   = '0'
    if (rect)   rect.setAttribute('width', '0')
    if (shadow) shadow.style.opacity = '0'

    const ease = 'cubic-bezier(.62,0,.35,1)'

    // Phase 1 — tracé du V
    vStroke.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 1200 * s, easing: ease, fill: 'forwards' })
    if (pen) {
      pen.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 1200 * s, easing: ease, fill: 'forwards' })
      pen.animate([{ opacity: 0.95, offset: 0 }, { opacity: 0.95, offset: 0.78 }, { opacity: 0, offset: 1 }], { duration: 1500 * s, fill: 'forwards' })
    }

    // Phase 2 — personnage rebondit
    if (person) {
      person.animate([
        { transform: 'translateY(125px) scale(.45)', opacity: 0, offset: 0 },
        { opacity: 1, offset: 0.30 },
        { transform: 'translateY(-24px) scale(1.08)', opacity: 1, offset: 0.55 },
        { transform: 'translateY(10px) scale(.97)',   opacity: 1, offset: 0.72 },
        { transform: 'translateY(-4px) scale(1.015)', opacity: 1, offset: 0.87 },
        { transform: 'translateY(0) scale(1)',        opacity: 1, offset: 1 },
      ], { duration: 1000 * s, delay: 1150 * s, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' })
    }
    if (shadow) shadow.animate([{ opacity: 0 }, { opacity: 0.45 }], { duration: 650 * s, delay: 1500 * s, fill: 'forwards' })

    // Phase 3 — wordmark wipe-in
    if (word) word.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 480 * s, delay: 2080 * s, fill: 'forwards' })

    if (rect) {
      const revealStart = performance.now() + 2080 * s
      const dur = 950 * s
      const target = 1245
      const tick = (now: number) => {
        let t = (now - revealStart) / dur
        if (t < 0) { rafRef.current = requestAnimationFrame(tick); return }
        if (t > 1) t = 1
        const e = 1 - Math.pow(1 - t, 3)
        rect.setAttribute('width', (target * e).toFixed(1))
        if (t < 1) rafRef.current = requestAnimationFrame(tick)
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    // Fade out et fin après l'animation complète
    setTimeout(() => {
      if (overlay) {
        overlay.style.transition = 'opacity 0.5s ease'
        overlay.style.opacity = '0'
        setTimeout(onDone, 520)
      }
    }, 3400 * s)
  }

  return (
    <div
      id="sp-overlay"
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: 'clamp(16px, 4vw, 40px)', padding: '0 clamp(12px, 4vw, 40px)',
        background: '#ffffff', fontFamily: "'Poppins','Inter',sans-serif", overflow: 'hidden',
      }}
    >
      <svg
        id="sp-logo"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1881 836"
        style={{ maxWidth: 'min(92%, 900px)', width: '100%', height: 'auto', display: 'block' }}
      >
        <defs>
          <linearGradient id="sp-vGrad" x1="200" y1="220" x2="430" y2="610" gradientUnits="userSpaceOnUse">
            <stop offset="0"    stopColor="#19C95C" />
            <stop offset="0.55" stopColor="#0AA547" />
            <stop offset="1"    stopColor="#017E33" />
          </linearGradient>
          <linearGradient id="sp-checkGrad" x1="380" y1="240" x2="470" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#06913E" />
            <stop offset="1" stopColor="#017A33" />
          </linearGradient>
          <mask id="sp-vDraw" maskUnits="userSpaceOnUse">
            <path id="sp-vDrawStroke" d="M 188 232 L 360 600 L 552 240" fill="none" stroke="#fff" strokeWidth="220" strokeLinecap="round" strokeLinejoin="round" />
          </mask>
          <clipPath id="sp-wordClip" clipPathUnits="userSpaceOnUse">
            <rect id="sp-wordClipRect" x="635" y="170" width="0" height="480" />
          </clipPath>
        </defs>

        <ellipse id="sp-iconShadow" cx="350" cy="640" rx="150" ry="16" fill="#0AA547" opacity="0" style={{filter:'blur(10px)'}} />

        <g id="sp-icon">
          <path mask="url(#sp-vDraw)" fill="url(#sp-vGrad)" d="M 120 224 Q 116 224 118 250 L 160 290 L 205 370 L 262 478 L 305 552 Q 330 596 362 602 Q 392 598 412 560 L 470 432 L 520 318 L 545 252 Q 556 232 540 234 Q 528 236 512 262 L 470 332 L 432 392 L 412 432 Q 405 448 396 432 L 360 372 L 300 290 L 262 232 Q 256 224 240 224 Z" />
          <path id="sp-vPen" d="M 188 232 L 360 600 L 552 240" fill="none" stroke="#5BF29B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity="0" />
          <g id="sp-person" style={{transformBox:'fill-box', transformOrigin:'50% 100%', opacity:0}}>
            <path fill="url(#sp-checkGrad)" d="M 372 304 Q 358 306 360 322 Q 362 338 382 360 L 420 410 Q 438 432 452 410 L 520 300 L 556 240 Q 562 230 548 236 Q 540 240 524 262 L 468 340 Q 448 366 430 344 L 408 318 Q 392 302 372 304 Z" />
            <circle cx="438" cy="243" r="44" fill="url(#sp-checkGrad)" />
          </g>
        </g>

        <g id="sp-wordmark" clipPath="url(#sp-wordClip)" style={{opacity:0}}>
          <text x="655" y="510" fontSize="252" fontWeight="700" letterSpacing="-4">
            <tspan fill="#1C1C1C">Vota</tspan><tspan fill="#0A9D43">rea</tspan>
          </text>
          <text x="662" y="590" fontSize="38" fontWeight="700" letterSpacing="0.5">
            <tspan fill="#1C1C1C">VOTEZ. PARTICIPEZ. CHOISISSEZ </tspan>
            <tspan fill="#12B04E">EN TOUTE CONFIANCE.</tspan>
          </text>
        </g>
      </svg>
    </div>
  )
}
