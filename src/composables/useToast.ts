import { ref } from 'vue'

const message = ref('')
const visible = ref(false)
let timer: number | undefined

export function useToast() {
  function show(msg: string) {
    message.value = msg
    visible.value = true
    window.clearTimeout(timer)
    timer = window.setTimeout(() => (visible.value = false), 1800)
  }
  return { message, visible, show }
}
