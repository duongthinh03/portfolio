<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SiteNav from './components/SiteNav.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import FocusSection from './components/FocusSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import StackSection from './components/StackSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useToast } from './composables/useToast'

const { message, visible } = useToast()

const activeId = ref('top')
const barEl = ref<HTMLElement | null>(null)
const toTopEl = ref<HTMLElement | null>(null)
const markerEl = ref<HTMLElement | null>(null)
const ptrEl = ref<HTMLElement | null>(null)

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches

let cleanups: Array<() => void> = []

function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  const secs = [...document.querySelectorAll('section')] as HTMLElement[]

  // ── Thanh tiến trình + nút lên đầu trang ──
  const onScroll = () => {
    const h = document.documentElement
    const max = h.scrollHeight - h.clientHeight
    const p = max > 0 ? (h.scrollTop / max) * 100 : 0
    if (barEl.value) barEl.value.style.width = p + '%'
    toTopEl.value?.classList.toggle('show', h.scrollTop > 600)
    place()
  }

  // ── Đặt vị trí node phát sáng trên spine ──
  const place = () => {
    if (!markerEl.value) return
    let active = secs[0]
    const mid = window.innerHeight * 0.4
    for (const s of secs) {
      if (s.getBoundingClientRect().top <= mid) active = s
    }
    if (!active) return
    const r = active.getBoundingClientRect()
    const y = Math.min(Math.max(r.top + Math.min(r.height, window.innerHeight) / 2, 60), window.innerHeight - 60)
    markerEl.value.style.top = y + 'px'
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', place)
  cleanups.push(() => window.removeEventListener('scroll', onScroll))
  cleanups.push(() => window.removeEventListener('resize', place))
  onScroll()

  // ── Scrollspy: làm nổi mục đang xem ──
  const spy = new IntersectionObserver(
    (es) => {
      es.forEach((e) => {
        if (e.isIntersecting) activeId.value = (e.target as HTMLElement).id
      })
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  ;['gioithieu', 'tap-trung', 'duan', 'stack', 'lienhe'].forEach((id) => {
    const el = document.getElementById(id)
    if (el) spy.observe(el)
  })
  cleanups.push(() => spy.disconnect())

  // ── Glow theo con trỏ chuột ──
  const ptr = ptrEl.value
  if (ptr && fine && !reduce) {
    let tx = innerWidth / 2
    let ty = innerHeight / 2
    let cx = tx
    let cy = ty
    let raf: number | null = null
    const loop = () => {
      cx += (tx - cx) * 0.12
      cy += (ty - cy) * 0.12
      ptr.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'
      raf = Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5 ? requestAnimationFrame(loop) : null
    }
    const onPtr = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      tx = e.clientX
      ty = e.clientY
      ptr.classList.add('on')
      if (!raf) loop()
    }
    window.addEventListener('pointermove', onPtr, { passive: true })
    cleanups.push(() => window.removeEventListener('pointermove', onPtr))
  }
})

onBeforeUnmount(() => {
  cleanups.forEach((fn) => fn())
  cleanups = []
})
</script>

<template>
  <div class="aurora" aria-hidden="true"><b class="b1"></b><b class="b2"></b><b class="b3"></b></div>

  <div class="spine" aria-hidden="true">
    <svg viewBox="0 0 64 1000" preserveAspectRatio="none">
      <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8B5CFF"/><stop offset="1" stop-color="#C861FF"/>
      </linearGradient></defs>
      <path class="track" d="M32 0 L32 1000"/>
      <path class="flow" d="M32 0 L32 1000"/>
    </svg>
  </div>
  <div class="node" ref="markerEl" aria-hidden="true">
    <svg width="64" height="64" viewBox="0 0 64 64" style="overflow:visible;filter:drop-shadow(0 0 6px rgba(255,180,84,.8))">
      <circle cx="32" cy="32" r="6" fill="#FFB454"/>
      <circle cx="32" cy="32" r="6" fill="none" stroke="#FFB454" stroke-width="2" opacity=".5">
        <animate attributeName="r" values="6;14;6" dur="2.4s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values=".5;0;.5" dur="2.4s" repeatCount="indefinite"/>
      </circle>
    </svg>
  </div>

  <div class="progress" ref="barEl" aria-hidden="true"></div>
  <div class="ptr" ref="ptrEl" aria-hidden="true"></div>

  <SiteNav :active-id="activeId" />

  <main class="wrap">
    <HeroSection />
    <AboutSection />
    <FocusSection />
    <ProjectsSection />
    <StackSection />
    <ContactSection />
  </main>

  <button class="totop" ref="toTopEl" type="button" aria-label="Lên đầu trang" @click="toTop">↑</button>
  <div class="toast" :class="{ show: visible }" role="status" aria-live="polite">{{ message }}</div>

  <SiteFooter />
</template>
