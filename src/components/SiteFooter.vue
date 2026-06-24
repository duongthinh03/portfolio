<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
const { m } = useLocale()
</script>

<template>
  <footer>
    <div class="wrap">
      <span>{{ m.foot.left }}</span>
      <span class="mono">{{ m.foot.right }}</span>
    </div>
  </footer>
</template>
