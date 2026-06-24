import type { Directive } from 'vue'

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches

// ── v-reveal: hiện dần khi cuộn tới (thay cho .reveal + IntersectionObserver cũ) ──
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in')
        io.unobserve(e.target)
      }
    })
  },
  { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
)
let revealCount = 0
export const vReveal: Directive<HTMLElement> = {
  mounted(el) {
    el.classList.add('reveal')
    el.style.transitionDelay = (revealCount++ % 4) * 60 + 'ms'
    io.observe(el)
  },
  unmounted(el) {
    io.unobserve(el)
  },
}

// ── v-tilt: nghiêng 3D + spotlight theo con trỏ (chỉ chuột, không reduced-motion) ──
export const vTilt: Directive<HTMLElement> = {
  mounted(el) {
    if (reduce || !fine) return
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      el.style.setProperty('--mx', x + 'px')
      el.style.setProperty('--my', y + 'px')
      const rx = (y / r.height - 0.5) * -5
      const ry = (x / r.width - 0.5) * 5
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`
    }
    const onLeave = () => {
      el.style.transform = ''
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    ;(el as any).__tilt = { onMove, onLeave }
  },
  unmounted(el) {
    const h = (el as any).__tilt
    if (h) {
      el.removeEventListener('pointermove', h.onMove)
      el.removeEventListener('pointerleave', h.onLeave)
    }
  },
}
