<script setup lang="ts">
import { ref } from 'vue'
import { useLocale } from '../composables/useLocale'
import { useTheme } from '../composables/useTheme'

defineProps<{ activeId: string }>()

const { locale, m, toggle: toggleLang } = useLocale()
const { toggle: toggleTheme } = useTheme()

const menuOpen = ref(false)
const links = [
  { id: 'gioithieu', key: 'about' },
  { id: 'tap-trung', key: 'focus' },
  { id: 'duan', key: 'projects' },
  { id: 'stack', key: 'stack' },
  { id: 'lienhe', key: 'contact' },
] as const

function close() {
  menuOpen.value = false
}
</script>

<template>
  <header class="nav">
    <div class="wrap">
      <div class="brand"><span class="dot"></span> <span class="gradtext">Dương Quang Thịnh.</span></div>
      <nav class="menu" :class="{ open: menuOpen }" id="menu">
        <a
          v-for="l in links"
          :key="l.id"
          :href="'#' + l.id"
          :class="{ active: activeId === l.id }"
          @click="close"
        >{{ m.nav[l.key] }}</a>
      </nav>
      <div class="nav-right">
        <button class="langbtn" type="button" :aria-label="locale === 'en' ? 'Chuyển sang tiếng Việt' : 'Switch to English'" title="VI / EN" @click="toggleLang">
          <svg class="globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>
          <span>{{ locale === 'en' ? 'VI' : 'EN' }}</span>
        </button>
        <button class="iconbtn" type="button" aria-label="Chuyển chế độ sáng/tối" title="Sáng / Tối" @click="toggleTheme">
          <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>
          <svg class="moon" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.6 6.6 0 0 0 9.8 9.8z"/></svg>
        </button>
        <button class="iconbtn hamb" type="button" aria-label="Mở menu" :aria-expanded="menuOpen ? 'true' : 'false'" aria-controls="menu" @click="menuOpen = !menuOpen">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>
  </header>
</template>
