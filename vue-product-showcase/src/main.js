import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#1E3A5F',
          secondary: '#E8622A',
          accent: '#F0A500',
          background: '#F8F9FA',
          surface: '#FFFFFF',
          error: '#CF4040',
          success: '#2D8A5E',
        },
      },
      dark: {
        colors: {
          primary: '#4A90D9',
          secondary: '#E8622A',
          accent: '#F0A500',
          background: '#0F1923',
          surface: '#1A2535',
          error: '#E57373',
          success: '#66BB6A',
        },
      },
    },
  },
})

const app = createApp(App)
app.use(store)
app.use(router)
app.use(vuetify)
app.mount('#app')
