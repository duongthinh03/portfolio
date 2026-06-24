import { createApp } from 'vue'
import App from './App.vue'
import { vReveal, vTilt } from './directives'
import './style.css'

createApp(App).directive('reveal', vReveal).directive('tilt', vTilt).mount('#app')
