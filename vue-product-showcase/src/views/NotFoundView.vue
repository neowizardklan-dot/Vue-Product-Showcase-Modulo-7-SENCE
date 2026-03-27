<template>
  <v-container class="d-flex flex-column align-center justify-center" style="min-height:60vh">
    <v-icon size="96" color="grey-lighten-2">mdi-map-search</v-icon>
    <h1 class="text-h3 font-weight-bold mt-4 mb-2">404</h1>
    <p class="text-h6 text-medium-emphasis mb-6">Página no encontrada</p>
    <v-btn color="primary" :to="{ name: 'home' }" prepend-icon="mdi-home">
      Volver al inicio
    </v-btn>
  </v-container>
</template>

<script>
import { defineComponent } from 'vue'
export default defineComponent({ name: 'NotFoundView' })
</script>
