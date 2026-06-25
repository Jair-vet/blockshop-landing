import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Hero usa clases CSS Modules — seleccionamos por atributo data- o por children directos
export function animateHeroEntrance(container: HTMLElement): void {
  const children = Array.from(container.children)
  if (!children.length) return

  gsap.set(children, { opacity: 0, y: 30 })

  gsap.to(children, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    stagger: 0.18,
    ease: 'power3.out',
    delay: 0.4,
    clearProps: 'transform',
  })
}

export function animateFeaturesOnScroll(container: HTMLElement): void {
  const cards = container.querySelectorAll('[class*="card"]')

  if (!cards.length) return

  gsap.set(cards, { opacity: 0, y: 60 })

  gsap.to(cards, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power2.out',
    clearProps: 'transform',
    scrollTrigger: {
      trigger: container,
      start: 'top 90%',
      once: true,
    },
  })
}

export function animateAboutSection(container: HTMLElement): void {
  const els = Array.from(container.querySelectorAll('[class*="label"], [class*="title"], [class*="body"], [class*="stats"]'))

  if (!els.length) return

  gsap.set(els, { opacity: 0, x: -30 })

  gsap.to(els, {
    opacity: 1,
    x: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power2.out',
    clearProps: 'transform',
    scrollTrigger: {
      trigger: container,
      start: 'top 88%',
      once: true,
    },
  })
}

export function animateNewsletterSection(container: HTMLElement): void {
  gsap.set(container, { opacity: 0, y: 40 })

  gsap.to(container, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: 'power2.out',
    clearProps: 'transform',
    scrollTrigger: {
      trigger: container,
      start: 'top 88%',
      once: true,
    },
  })
}

export function animateParallaxLayer(el: HTMLElement, speed: number): void {
  gsap.to(el, {
    x: () => speed * 100,
    ease: 'none',
    scrollTrigger: {
      trigger: el.parentElement ?? el,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
    },
  })
}

export function cleanupScrollTriggers(): void {
  ScrollTrigger.getAll().forEach((t) => t.kill())
}
