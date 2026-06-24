import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { voterBrowseUrl } from "@/lib/contest-service"
import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"

export default function NotFoundPage() {
  const bodyRef     = useRef<SVGGElement>(null)
  const headRef     = useRef<SVGGElement>(null)
  const armLRef     = useRef<SVGGElement>(null)
  const forearmLRef = useRef<SVGGElement>(null)
  const armRRef     = useRef<SVGGElement>(null)
  const forearmRRef = useRef<SVGGElement>(null)
  const sadRef      = useRef<SVGGElement>(null)
  const q1Ref       = useRef<SVGTextElement>(null)
  const q2Ref       = useRef<SVGTextElement>(null)
  const rafRef      = useRef<number>(0)
  const t0Ref       = useRef<number>(0)

  useEffect(() => {
    t0Ref.current = performance.now()

    const frame = (now: number) => {
      const t = (now - t0Ref.current) / 1000
      const breathe = Math.sin(t * 1.6) * 1.6
      const wob     = Math.sin(t * 0.9)
      const tilt    = -2 + 6 * Math.sin(t * 0.8)
      const sUp     = 1.5 * wob

      if (bodyRef.current)     bodyRef.current.style.transform     = `translateY(${breathe.toFixed(2)}px)`
      if (headRef.current)     headRef.current.style.transform     = `rotate(${tilt.toFixed(2)}deg)`
      if (armLRef.current)     armLRef.current.style.transform     = `rotate(${(12 + sUp).toFixed(2)}deg)`
      if (forearmLRef.current) forearmLRef.current.style.transform = `rotate(${(66 + 4 * Math.sin(t * 1.2)).toFixed(2)}deg)`
      if (armRRef.current)     armRRef.current.style.transform     = `rotate(${(-12 - sUp).toFixed(2)}deg)`
      if (forearmRRef.current) forearmRRef.current.style.transform = `rotate(${(-66 - 4 * Math.sin(t * 1.2)).toFixed(2)}deg)`
      if (sadRef.current)      sadRef.current.style.transform      = `translateY(${(Math.sin(t * 2)).toFixed(2)}px)`

      if (q1Ref.current) {
        q1Ref.current.style.transform = `translateY(${(Math.sin(t * 1.4) * 6 - 3).toFixed(2)}px) rotate(${(-12 + wob * 4).toFixed(1)}deg)`
        q1Ref.current.style.opacity   = (0.65 + 0.35 * Math.sin(t * 1.4)).toFixed(2)
      }
      if (q2Ref.current) {
        q2Ref.current.style.transform = `translateY(${(Math.sin(t * 1.7 + 1) * 6 - 3).toFixed(2)}px) rotate(${(10 - wob * 4).toFixed(1)}deg)`
        q2Ref.current.style.opacity   = (0.6 + 0.4 * Math.sin(t * 1.7 + 1)).toFixed(2)
      }

      rafRef.current = requestAnimationFrame(frame)
    }

    rafRef.current = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <>
      <Navbar />
      <div className="vt404-root">
      <style>{`
        .vt404-root {
          position: relative; width: 100%; min-height: 80vh; box-sizing: border-box;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          background: #ffffff; font-family: 'Poppins', 'Inter', sans-serif;
          padding: clamp(40px,8vw,72px) clamp(16px,5vw,24px) clamp(48px,8vw,72px);
          overflow: hidden;
        }
        .vt404-logo { display: none; }
        .vt404-logo-text { font-size: clamp(15px,2.2vw,22px); font-weight: 700; letter-spacing: -.5px; color: #1C1C1C; }
        .vt404-scene { max-width: min(90%, 460px); width: 100%; height: auto; display: block; overflow: visible; }
        .vt404-h1 { margin: 6px 0 0; font-size: clamp(56px,18vw,88px); line-height: .9; font-weight: 800; letter-spacing: clamp(-2px,-1vw,-4px); color: #1C1C1C; }
        .vt404-h2 { margin: clamp(10px,1.5vw,12px) 0 0; font-size: clamp(17px,3.5vw,27px); font-weight: 700; letter-spacing: -.5px; color: #1C1C1C; text-align: center; }
        .vt404-p  { margin: clamp(10px,1.5vw,12px) 0 0; max-width: 460px; text-align: center; font-size: clamp(14px,1.8vw,16px); line-height: 1.65; color: #6b726b; padding: 0 4px; }
        .vt404-ctas { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 14px; margin-top: clamp(22px,4vw,30px); }
        .vt404-btn-primary {
          display: inline-flex; align-items: center; gap: 9px;
          padding: clamp(12px,1.8vw,15px) clamp(20px,3vw,28px);
          border-radius: 999px; background: #0AA547; color: #fff; text-decoration: none;
          font-size: clamp(13px,1.6vw,15px); font-weight: 600; letter-spacing: .2px;
          box-shadow: 0 8px 20px rgba(10,165,71,.28); transition: background .2s, transform .2s;
        }
        .vt404-btn-primary:hover  { background: #08913c; transform: translateY(-1px); }
        .vt404-btn-secondary {
          display: inline-flex; align-items: center; gap: 9px;
          padding: clamp(12px,1.8vw,15px) clamp(20px,3vw,28px);
          border-radius: 999px; background: #fff; color: #1C1C1C; text-decoration: none;
          font-size: clamp(13px,1.6vw,15px); font-weight: 600; letter-spacing: .2px;
          border: 1px solid #e3e6e3; transition: all .2s;
        }
        .vt404-btn-secondary:hover { border-color: #0AA547; color: #08823a; background: #f6fbf7; transform: translateY(-1px); }
        .vt404-tagline { margin: clamp(22px,4vw,32px) 0 0; font-size: clamp(10px,1.2vw,13px); font-weight: 500; letter-spacing: .4px; color: #aab0aa; text-align: center; }
        @media (max-width: 480px) {
          .vt404-ctas { flex-direction: column; width: 100%; }
          .vt404-btn-primary, .vt404-btn-secondary { width: 100%; justify-content: center; }
        }
      `}</style>

      {/* Logo header */}
      <div className="vt404-logo">
        <svg viewBox="80 175 520 460" width="46" height="40" aria-hidden="true">
          <defs>
            <linearGradient id="vg404c" x1="200" y1="220" x2="430" y2="610" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#19C95C"/><stop offset="0.55" stopColor="#0AA547"/><stop offset="1" stopColor="#017E33"/>
            </linearGradient>
            <linearGradient id="cg404c" x1="380" y1="240" x2="470" y2="460" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#06913E"/><stop offset="1" stopColor="#017A33"/>
            </linearGradient>
          </defs>
          <path fill="url(#vg404c)" d="M 120 224 Q 116 224 118 250 L 160 290 L 205 370 L 262 478 L 305 552 Q 330 596 362 602 Q 392 598 412 560 L 470 432 L 520 318 L 545 252 Q 556 232 540 234 Q 528 236 512 262 L 470 332 L 432 392 L 412 432 Q 405 448 396 432 L 360 372 L 300 290 L 262 232 Q 256 224 240 224 Z"/>
          <path fill="url(#cg404c)" d="M 372 304 Q 358 306 360 322 Q 362 338 382 360 L 420 410 Q 438 432 452 410 L 520 300 L 556 240 Q 562 230 548 236 Q 540 240 524 262 L 468 340 Q 448 366 430 344 L 408 318 Q 392 302 372 304 Z"/>
          <circle cx="438" cy="243" r="44" fill="url(#cg404c)"/>
        </svg>
        <span className="vt404-logo-text">Vota<span style={{ color: "#0A9D43" }}>rea</span></span>
      </div>

      {/* Character scene */}
      <svg
        className="vt404-scene"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="455 135 520 415"
      >
        <defs>
          <linearGradient id="shirt404" x1="0" y1="250" x2="0" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#19C95C"/><stop offset="1" stopColor="#0AA547"/>
          </linearGradient>
          <linearGradient id="screen404" x1="0" y1="200" x2="0" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffffff"/><stop offset="1" stopColor="#f3f7f4"/>
          </linearGradient>
        </defs>

        {/* Kiosk with error screen */}
        <g>
          <ellipse cx="840" cy="528" rx="92" ry="16" fill="#000" opacity="0.10"/>
          <rect x="828" y="360" width="24" height="160" rx="6" fill="#C9D2CC"/>
          <rect x="828" y="360" width="11" height="160" rx="5" fill="#DCE3DE"/>
          <rect x="744" y="196" width="196" height="176" rx="20" fill="#2C322E"/>
          <rect x="756" y="208" width="172" height="152" rx="12" fill="url(#screen404)"/>
          {/* Sad face on screen */}
          <g ref={sadRef} style={{ transformBox: "view-box", transformOrigin: "842px 252px" }}>
            <path d="M820 244 l14 12 M834 244 l-14 12" stroke="#C0432D" strokeWidth="5" strokeLinecap="round"/>
            <path d="M866 244 l14 12 M880 244 l-14 12" stroke="#C0432D" strokeWidth="5" strokeLinecap="round"/>
            <path d="M824 286 q18 -16 36 0" fill="none" stroke="#C0432D" strokeWidth="5" strokeLinecap="round"/>
          </g>
          <text x="842" y="344" fontSize="30" fontWeight="800" letterSpacing="1" fill="#0AA547" textAnchor="middle">404</text>
        </g>

        {/* Character */}
        <g>
          <ellipse cx="600" cy="528" rx="78" ry="13" fill="#000" opacity="0.12"/>
          <g ref={bodyRef}>
            {/* Legs */}
            <g>
              <rect x="578" y="383" width="23" height="70" rx="11.5" fill="#2E343A"/>
              <rect x="580" y="447" width="20" height="64" rx="10" fill="#262C31"/>
              <path d="M581 506 q-5 15 13 16 l16 0 q7 0 7 -8 l0 -6 q-18 -3 -36 -2 z" fill="#15181B"/>
            </g>
            <g>
              <rect x="599" y="383" width="23" height="70" rx="11.5" fill="#22272C"/>
              <rect x="601" y="447" width="20" height="64" rx="10" fill="#1B2024"/>
              <path d="M602 506 q-5 15 13 16 l16 0 q7 0 7 -8 l0 -6 q-18 -3 -36 -2 z" fill="#101315"/>
            </g>

            {/* Back arm (left) */}
            <g ref={armLRef} style={{ transformBox: "view-box", transformOrigin: "565px 262px" }}>
              <rect x="556" y="260" width="19" height="52" rx="9.5" fill="#0e9f44"/>
              <g ref={forearmLRef} style={{ transformBox: "view-box", transformOrigin: "565px 311px" }}>
                <rect x="558" y="309" width="15" height="46" rx="7.5" fill="#E9B58C"/>
                <circle cx="565" cy="358" r="11" fill="#EFC097"/>
              </g>
            </g>

            {/* Torso */}
            <path d="M566 272 q-5 -22 34 -22 q39 0 34 22 l6 116 q2 13 -13 13 l-54 0 q-15 0 -13 -13 z" fill="url(#shirt404)"/>
            <path d="M584 251 l16 17 l16 -17 q-16 -8 -32 0 z" fill="#0b8f3d"/>

            {/* Front arm (right) */}
            <g ref={armRRef} style={{ transformBox: "view-box", transformOrigin: "635px 262px" }}>
              <rect x="626" y="260" width="19" height="52" rx="9.5" fill="#0AA547"/>
              <g ref={forearmRRef} style={{ transformBox: "view-box", transformOrigin: "635px 311px" }}>
                <rect x="628" y="309" width="15" height="46" rx="7.5" fill="#EFC097"/>
                <circle cx="635" cy="358" r="11" fill="#F0C29A"/>
              </g>
            </g>

            {/* Head */}
            <g ref={headRef} style={{ transformBox: "view-box", transformOrigin: "600px 232px" }}>
              <rect x="592" y="230" width="16" height="24" rx="7" fill="#E9B58C"/>
              <ellipse cx="600" cy="195" rx="35" ry="39" fill="#F0C29A"/>
              <circle cx="566" cy="198" r="7" fill="#E9B58C"/>
              <circle cx="634" cy="198" r="7" fill="#E9B58C"/>
              {/* Hair */}
              <path d="M563 188 q-4 -44 37 -46 q41 2 37 46 q-10 -20 -37 -18 q-27 -2 -37 18 z" fill="#3A2E26"/>
              <path d="M563 190 q6 -16 20 -18 q-10 10 -8 22 q-9 -1 -12 -4 z" fill="#2C231C"/>
              {/* Puzzled eyebrows */}
              <rect x="578" y="176" width="15" height="4" rx="2" fill="#3A2E26" transform="rotate(-8 585 178)"/>
              <rect x="607" y="177" width="15" height="4" rx="2" fill="#3A2E26" transform="rotate(6 614 179)"/>
              {/* Eyes */}
              <ellipse cx="586" cy="192" rx="4.6" ry="5.4" fill="#2B2B2B"/>
              <ellipse cx="614" cy="192" rx="4.6" ry="5.4" fill="#2B2B2B"/>
              <circle cx="587.4" cy="190.4" r="1.5" fill="#fff"/>
              <circle cx="615.4" cy="190.4" r="1.5" fill="#fff"/>
              {/* Nose */}
              <path d="M600 198 l-3 9 l5 0" fill="none" stroke="#D9A077" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
              {/* Puzzled mouth */}
              <path d="M592 217 q8 -3 17 1" fill="none" stroke="#9B5C46" strokeWidth="3" strokeLinecap="round"/>
            </g>
          </g>
        </g>

        {/* Floating question marks */}
        <text ref={q1Ref} x="520" y="210" fontSize="40" fontWeight="800" fill="#CDEBD7" style={{ transformBox: "view-box", transformOrigin: "520px 210px" }}>?</text>
        <text ref={q2Ref} x="676" y="180" fontSize="28" fontWeight="800" fill="#9BD9B0" style={{ transformBox: "view-box", transformOrigin: "676px 180px" }}>?</text>
      </svg>

      <h1 className="vt404-h1">4<span style={{ color: "#0AA547" }}>0</span>4</h1>
      <h2 className="vt404-h2">Cette page s'est volatilisée</h2>
      <p className="vt404-p">Notre électeur cherche, mais cette page reste introuvable. Pas d'inquiétude — votre voix compte toujours.</p>

      <div className="vt404-ctas">
        <Link to="/" className="vt404-btn-primary">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>
          </svg>
          Retour à l'accueil
        </Link>
        <a href={voterBrowseUrl()} className="vt404-btn-secondary">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>
          </svg>
          Rechercher un vote
        </a>
      </div>

      <p className="vt404-tagline">
        VOTEZ. PARTICIPEZ. CHOISISSEZ <span style={{ color: "#12B04E" }}>EN TOUTE CONFIANCE.</span>
      </p>
    </div>
    <Footer />
    </>
  )
}
