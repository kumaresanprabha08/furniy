import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

export default function useMotion(route) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const hero = document.querySelector('.hero')
      let move
      if (hero) {
        gsap.timeline({ defaults: { ease: 'power3.out' } })
          .from('.hero__bg', { clipPath: 'inset(12% 8% 12% 8%)', scale: 1.15, duration: 1.4 })
          .from('.hero .badge', { opacity: 0, duration: .5 }, .4)
          .from('.hero .line > span', { yPercent: 110, stagger: .12, duration: .9 }, .5)
          .from('.hero__text > p', { y: 24, opacity: 0 }, .9)
          .from('.hero__actions > *', { y: 16, opacity: 0, stagger: .1 }, 1)
        gsap.to('.hero__bg', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
        const x = gsap.quickTo('.hero__bg', 'x', { duration: .8 })
        move = (e) => x((e.clientX / window.innerWidth - .5) * -24)
        hero.addEventListener('pointermove', move)
      }
      const items = gsap.utils.toArray('.categories > a, .head, .grid > *, .offer, .feature > img, .promise, blockquote, figure, .news__inner, .footer__grid > *')
      gsap.set(items, { opacity: 0, y: 32 })
      ScrollTrigger.batch(items, { start: 'top 90%', once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, stagger: .1, duration: .7, clearProps: 'all' }) })
      gsap.utils.toArray('.feature > img, .split img').forEach((img) =>
        gsap.from(img, { clipPath: 'inset(0 100% 0 0)', duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: img, start: 'top 85%', once: true } }))
      return () => hero?.removeEventListener('pointermove', move)
    })
    return () => mm.revert()
  }, [route])
}
