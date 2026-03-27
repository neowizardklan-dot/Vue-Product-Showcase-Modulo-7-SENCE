<template>
  <v-footer color="surface" border="t" class="py-4 px-6" data-testid="app-footer">
    <v-row align="center" justify="space-between" no-gutters>
      <v-col cols="auto">
        <div class="d-flex align-center gap-2">
          <v-icon color="primary">mdi-storefront</v-icon>
          <span class="text-body-2 text-medium-emphasis">
            VueShop — Proyecto Módulo 7 · Alkemy
          </span>
        </div>
      </v-col>
      <v-col cols="auto">
        <span class="text-caption text-disabled">
          Vue 3 · Vuex · Vuetify · Axios
        </span>
      </v-col>
    </v-row>
  </v-footer>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'AppFooter',
})
</script>
