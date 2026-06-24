<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
const { m } = useLocale()

// File ảnh đặt trong public/ (phục vụ ở root). Bind động để Vite không cố
// resolve lúc build — coi như URL runtime thuần.
const portraitSrc = '/portrait.jpg'

// Chưa có file portrait.jpg → ẩn <img>, để lộ khối placeholder bên dưới.
function hideImg(e: Event) {
  ;(e.target as HTMLElement).remove()
}
</script>

<template>
  <section id="gioithieu">
    <div class="sec-head" v-reveal><span class="sec-tag mono">{{ m.about.tag }}</span></div>
    <div class="about">
      <div v-reveal>
        <p v-html="m.about.p1"></p>
        <p v-html="m.about.p2"></p>
        <p v-html="m.about.p3"></p>
        <div class="edu">
          <b>{{ m.about.eduName }}</b>
          {{ m.about.eduMeta }}
        </div>
      </div>
      <div v-reveal>
        <!-- ẢNH THẬT: thả file "portrait.jpg" vào thư mục public/ là tự hiện.
             Chưa có file thì <img> tự xoá, khối placeholder bên dưới hiện thay. -->
        <div class="mono-card">
          <img class="portrait" :src="portraitSrc" alt="Ảnh chân dung Dương Quang Thịnh" loading="lazy" decoding="async" @error="hideImg">
          <div class="glow"></div>
          <svg class="grid" viewBox="0 0 200 250" preserveAspectRatio="none">
            <g stroke="rgba(255,255,255,.22)" stroke-width="1" fill="none">
              <circle cx="40" cy="55" r="5"/><circle cx="155" cy="40" r="5"/><circle cx="110" cy="130" r="5"/><circle cx="45" cy="200" r="5"/><circle cx="165" cy="210" r="5"/>
              <path d="M40 55 L110 130 M155 40 L110 130 M110 130 L45 200 M110 130 L165 210"/>
            </g>
          </svg>
          <div class="ini">Dương Quang Thịnh</div>
          <div class="tagline"><span>FULL STACK DEV</span><span>HÀ NỘI</span></div>
        </div>
      </div>
    </div>
  </section>
</template>
