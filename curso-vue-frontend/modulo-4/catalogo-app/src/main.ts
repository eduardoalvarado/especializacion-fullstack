import './assets/main.css'

import { createApp, vaporInteropPlugin } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import { router } from './router'
import { iniciarMedicion } from './medicion/metricas'
import { useCatalogoStore } from './stores/catalogo'

iniciarMedicion()

const app = createApp(App)
app.use(createPinia())
app.use(router)
// Permite mezclar componentes Vapor (`<script setup vapor>`) con los normales.
app.use(vaporInteropPlugin)

useCatalogoStore().cargar()
app.mount('#app')
