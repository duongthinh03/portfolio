<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
import { projects } from '../data/content'
const { locale, m } = useLocale()
</script>

<template>
  <section id="duan">
    <div class="sec-head" v-reveal>
      <span class="sec-tag mono">{{ m.proj.tag }}</span>
      <h2>{{ m.proj.h2 }}</h2>
    </div>
    <div class="proj">
      <component
        :is="p.link ? 'a' : 'div'"
        v-for="p in projects"
        :key="p.idx"
        class="pcard"
        v-reveal
        v-tilt
        :href="p.link"
        :target="p.link ? '_blank' : undefined"
        :rel="p.link ? 'noopener' : undefined"
      >
        <span class="spot"></span>
        <span class="idx mono">{{ p.idx }}</span>
        <div>
          <span class="role mono">{{ p.role[locale] }}</span>
          <h3 v-html="p.title[locale]"></h3>
          <p>{{ p.desc[locale] }}</p>
          <div class="tags"><span v-for="t in p.tags" :key="t">{{ t }}</span></div>
        </div>
        <span v-if="p.locked" class="lock" :title="p.lockTitle?.[locale]" :aria-label="p.lockTitle?.[locale]">🔒</span>
        <span v-else class="arrow">↗</span>
      </component>
    </div>
    <p class="more" v-reveal v-html="m.proj.more"></p>
  </section>
</template>
