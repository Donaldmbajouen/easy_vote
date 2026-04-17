"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export function useGsapFadeIn<T extends HTMLElement>(
  options: {
    y?: number
    x?: number
    duration?: number
    delay?: number
    stagger?: number
    start?: string
  } = {}
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const children = el.querySelectorAll("[data-gsap]")
    const targets = children.length > 0 ? children : el

    gsap.set(targets, {
      opacity: 0,
      y: options.y ?? 40,
      x: options.x ?? 0,
    })

    const ctx = gsap.context(() => {
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        x: 0,
        duration: options.duration ?? 0.8,
        delay: options.delay ?? 0,
        stagger: options.stagger ?? 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: options.start ?? "top 85%",
          toggleActions: "play none none none",
        },
      })
    }, el)

    return () => ctx.revert()
  }, [options.y, options.x, options.duration, options.delay, options.stagger, options.start])

  return ref
}

export function useGsapStagger<T extends HTMLElement>(
  selector: string,
  options: {
    y?: number
    duration?: number
    stagger?: number
    start?: string
  } = {}
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const targets = el.querySelectorAll(selector)
    if (!targets.length) return

    gsap.set(targets, { opacity: 0, y: options.y ?? 50 })

    const ctx = gsap.context(() => {
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: options.duration ?? 0.7,
        stagger: options.stagger ?? 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: options.start ?? "top 80%",
          toggleActions: "play none none none",
        },
      })
    }, el)

    return () => ctx.revert()
  }, [selector, options.y, options.duration, options.stagger, options.start])

  return ref
}

export function useGsapScale<T extends HTMLElement>(
  options: {
    scale?: number
    duration?: number
    start?: string
  } = {}
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    gsap.set(el, { opacity: 0, scale: options.scale ?? 0.9 })

    const ctx = gsap.context(() => {
      gsap.to(el, {
        opacity: 1,
        scale: 1,
        duration: options.duration ?? 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: options.start ?? "top 85%",
          toggleActions: "play none none none",
        },
      })
    }, el)

    return () => ctx.revert()
  }, [options.scale, options.duration, options.start])

  return ref
}

export function useGsapParallax<T extends HTMLElement>(speed: number = 50) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: speed,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      })
    }, el)

    return () => ctx.revert()
  }, [speed])

  return ref
}

export function useGsapCounter(target: number, duration: number = 2) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const obj = { val: 0 }

    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: target,
        duration,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          toggleActions: "play none none none",
        },
        onUpdate: () => {
          el.textContent = Math.floor(obj.val).toLocaleString("fr-FR")
        },
      })
    }, el)

    return () => ctx.revert()
  }, [target, duration])

  return ref
}
