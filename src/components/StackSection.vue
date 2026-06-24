<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
import { stackCols } from '../data/content'
const { m } = useLocale()
</script>

<template>
  <section id="stack">
    <div class="sec-head" v-reveal>
      <span class="sec-tag mono">{{ m.stack.tag }}</span>
      <h2>{{ m.stack.h2 }}</h2>
    </div>
    <div class="stack" v-reveal>
      <div class="it" v-for="col in stackCols" :key="col.key">
        <div class="k">{{ m.stack[col.key] }}</div>
        <div class="v">
          <template v-for="(line, i) in col.items" :key="i"><br v-if="i">{{ line }}</template>
        </div>
      </div>
    </div>
  </section>
</template>
