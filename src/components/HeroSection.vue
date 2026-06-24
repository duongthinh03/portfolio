<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useLocale } from '../composables/useLocale'
import { roles } from '../data/content'

const { locale, m } = useLocale()
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

// ── Đếm số động ở ô "Dự án đã hoàn thành" ──
const countEl = ref<HTMLElement | null>(null)
const COUNT = 5
const SUFFIX = '+'
function runCount() {
  const el = countEl.value
  if (!el) return
  if (reduce) {
    el.textContent = COUNT + SUFFIX
    return
  }
  const co = new IntersectionObserver(
    (es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return
        co.disconnect()
        const dur = 1100
        const t0 = performance.now()
        const tick = (now: number) => {
          const k = Math.min((now - t0) / dur, 1)
          const val = Math.round((1 - Math.pow(1 - k, 3)) * COUNT)
          el.textContent = val + SUFFIX
          if (k < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      })
    },
    { threshold: 0.6 },
  )
  co.observe(el)
}

// ── Chữ vai trò tự gõ ──
const roleEl = ref<HTMLElement | null>(null)
let roleTimer: number | undefined
function startRoles() {
  const el = roleEl.value
  if (!el) return
  window.clearTimeout(roleTimer)
  const list = roles[locale.value]
  if (reduce) {
    el.textContent = list[0]
    return
  }
  let i = 0
  let j = 0
  let del = false
  const step = () => {
    const w = list[i]
    j += del ? -1 : 1
    el.textContent = w.slice(0, j)
    let d = del ? 42 : 88
    if (!del && j >= w.length) {
      d = 1500
      del = true
    } else if (del && j <= 0) {
      del = false
      i = (i + 1) % list.length
      d = 300
    }
    roleTimer = window.setTimeout(step, d)
  }
  step()
}

function printCV() {
  window.print()
}

watch(locale, startRoles)
onMounted(() => {
  runCount()
  startRoles()
})
onBeforeUnmount(() => window.clearTimeout(roleTimer))
</script>

<template>
  <section class="hero" id="top">
    <div class="eyebrow mono" v-reveal>
      <span>{{ m.hero.role0 }}</span> · <span class="role" ref="roleEl" aria-live="polite"></span> · <span>{{ m.hero.loc }}</span>
    </div>
    <h1 v-reveal v-html="m.hero.h1"></h1>
    <p class="lede" v-reveal v-html="m.hero.lede"></p>
    <div class="cta-row" v-reveal>
      <a class="btn primary" href="#duan">{{ m.hero.cta1 }}</a>
      <a class="btn ghost" href="#lienhe">{{ m.hero.cta2 }}</a>
      <button class="btn ghost" type="button" @click="printCV">{{ m.hero.cv }}</button>
    </div>
    <div class="strip" v-reveal>
      <div class="cell"><div class="num">.NET</div><div class="lab">{{ m.hero.s1 }}</div></div>
      <div class="cell"><div class="num">Microservices</div><div class="lab">{{ m.hero.s2 }}</div></div>
      <div class="cell"><div class="num">Banking</div><div class="lab">{{ m.hero.s3 }}</div></div>
      <div class="cell"><div class="num" ref="countEl">0</div><div class="lab">{{ m.hero.s4 }}</div></div>
    </div>
  </section>
</template>
