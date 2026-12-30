import { createApp, createSSRApp } from 'vue'
import '@fontsource-variable/outfit'
import '@fontsource-variable/plus-jakarta-sans'
import '@fortawesome/fontawesome-free/css/fontawesome.css'
import '@fortawesome/fontawesome-free/css/solid.css'
import '@fortawesome/fontawesome-free/css/regular.css'
import '@fortawesome/fontawesome-free/css/brands.css'
import App from './App.vue'
import './styles/variables.scss'

const snapshot = document.getElementById('portfolio-data')?.textContent
const app = snapshot
  ? createSSRApp(App, { initialData: JSON.parse(snapshot) })
  : createApp(App)
app.mount('#app')
