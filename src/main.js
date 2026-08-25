import { createApp } from 'vue';

import App from './App.vue'
import router from './router' // Router ulangan bo'lishi shart!
import './assets/main.css'

const app = createApp(App)

app.use(router) // Router shu yerda chaqirilishi kerak
app.mount('#app')