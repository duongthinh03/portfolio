import { computed, ref } from 'vue'
import { messages, type Locale } from '../data/content'

function initial(): Locale {
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'vi'
  } catch {
    return 'vi'
  }
}

// Singleton reactive locale — chia sẻ giữa mọi component.
const locale = ref<Locale>(initial())

function apply(l: Locale) {
  document.documentElement.lang = l
  try {
    localStorage.setItem('lang', l)
  } catch {
    /* ignore */
  }
}
apply(locale.value)

export function useLocale() {
  const m = computed(() => messages[locale.value])
  function toggle() {
    locale.value = locale.value === 'en' ? 'vi' : 'en'
    apply(locale.value)
  }
  return { locale, m, toggle }
}
