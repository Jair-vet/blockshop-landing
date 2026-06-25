import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ParallaxConfig } from '../types'

gsap.registerPlugin(ScrollTrigger)

export function useParallax(
  ref: RefObject<HTMLElement | null>,
  config: ParallaxConfig
): void {
  const { speed, direction = 'vertical' } = config

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const yPercent = direction === 'vertical' ? speed * 30 : 0
    const xPercent = direction === 'horizontal' ? speed * 30 : 0

    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent,
        xPercent,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    })

    return () => ctx.revert()
  }, [ref, speed, direction])
}
