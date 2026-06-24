import { ref } from 'vue'

type Theme = 'light' | 'dark'

function current(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
}

// Theme đã được đặt sớm bằng script inline trong index.html (chống nháy màu).
const theme = ref<Theme>(current())

export function useTheme() {
  function toggle() {
    const next: Theme = theme.value === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    root.classList.add('theming')
    root.setAttribute('data-theme', next)
    theme.value = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* ignore */
    }
    window.setTimeout(() => root.classList.remove('theming'), 400)
  }
  return { theme, toggle }
}
