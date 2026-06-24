<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
const { m } = useLocale()
</script>

<template>
  <section id="tap-trung">
    <div class="sec-head" v-reveal>
      <span class="sec-tag mono">{{ m.focus.tag }}</span>
      <h2>{{ m.focus.h2 }}</h2>
    </div>
    <div class="focus">
      <div class="fcard" v-reveal v-tilt>
        <span class="spot"></span>
        <div class="n mono">A</div>
        <h3 v-html="m.focus.a.h"></h3>
        <p>{{ m.focus.a.p }}</p>
      </div>
      <div class="fcard" v-reveal v-tilt>
        <span class="spot"></span>
        <div class="n mono">B</div>
        <h3 v-html="m.focus.b.h"></h3>
        <p>{{ m.focus.b.p }}</p>
      </div>
      <div class="fcard" v-reveal v-tilt>
        <span class="spot"></span>
        <div class="n mono">C</div>
        <h3 v-html="m.focus.c.h"></h3>
        <p>{{ m.focus.c.p }}</p>
      </div>
    </div>
  </section>
</template>
