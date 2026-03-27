<template>
  <v-app-bar
    elevation="0"
    border="b"
    color="surface"
    class="px-4"
    data-testid="app-header"
  >
    <router-link to="/" class="text-decoration-none">
      <div class="d-flex align-center gap-2">
        <v-icon color="primary" size="28">mdi-storefront</v-icon>
        <span class="app-brand text-primary font-weight-bold text-h6">
          VueShop
        </span>
      </div>
    </router-link>

    <v-spacer />

    <v-btn
      variant="text"
      :to="{ name: 'home' }"
      class="mr-2"
    >
      Catálogo
    </v-btn>

    <v-btn
      variant="text"
      :to="{ name: 'favorites' }"
      class="mr-2"
    >
      <v-icon start>mdi-heart</v-icon>
      Favoritos
      <v-badge
        v-if="favoritesCount > 0"
        :content="favoritesCount"
        color="secondary"
        floating
      />
    </v-btn>

    <v-btn
      :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
      variant="text"
      @click="$emit('toggle-theme')"
      :aria-label="isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
    />
  </v-app-bar>
</template>

<script>
import { defineComponent, computed } from 'vue'
import { useStore } from 'vuex'
import { useTheme } from 'vuetify'

export default defineComponent({
  name: 'AppHeader',
  emits: ['toggle-theme'],

  setup() {
    const store = useStore()
    const theme = useTheme()

    const favoritesCount = computed(
      () => store.getters['favorites/favoritesCount']
    )
    const isDark = computed(() => theme.global.current.value.dark)

    return { favoritesCount, isDark }
  },
})
</script>

<style scoped>
.app-brand {
  letter-spacing: -0.5px;
}
</style>
