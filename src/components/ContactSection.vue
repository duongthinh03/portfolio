<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
import { useToast } from '../composables/useToast'

const { m } = useLocale()
const { show } = useToast()
const EMAIL = 'dqthinhdq03@gmail.com'

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL)
    show(m.value.contact.copied + EMAIL)
  } catch {
    show(EMAIL)
  }
}
</script>

<template>
  <section class="contact" id="lienhe">
    <div class="sec-head" v-reveal style="justify-content:center"><span class="sec-tag mono">{{ m.contact.tag }}</span></div>
    <h2 v-reveal v-html="m.contact.h2"></h2>
    <p class="lede" v-reveal>{{ m.contact.lede }}</p>
    <div class="links" v-reveal>
      <a :href="'mailto:' + EMAIL">✉ {{ EMAIL }}</a>
      <button class="copy" type="button" aria-label="Sao chép email" @click="copyEmail">{{ m.contact.copy }}</button>
      <a href="tel:0869641679">📞 0869 641 679</a>
      <a href="https://github.com/duongthinh03" target="_blank" rel="noopener">GitHub</a>
      <a href="https://www.linkedin.com/in/duongthinh03" target="_blank" rel="noopener">LinkedIn</a>
    </div>
  </section>
</template>
