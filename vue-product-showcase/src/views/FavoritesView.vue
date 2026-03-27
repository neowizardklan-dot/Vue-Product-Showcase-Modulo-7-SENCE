<template>
  <v-container class="py-6" data-testid="favorites-view">
    <h1 class="text-h4 font-weight-bold mb-2">Mis Favoritos</h1>
    <p class="text-body-1 text-medium-emphasis mb-6">
      {{ favoritesCount }} producto{{ favoritesCount !== 1 ? 's' : '' }} guardado{{ favoritesCount !== 1 ? 's' : '' }}
    </p>

    <!-- Vacío -->
    <div
      v-if="favoritesCount === 0"
      class="d-flex flex-column align-center py-16 gap-4"
    >
      <v-icon size="80" color="grey-lighten-1">mdi-heart-outline</v-icon>
      <h3 class="text-h6 text-medium-emphasis">Todavía no tienes favoritos</h3>
      <p class="text-body-2 text-disabled text-center" style="max-width:280px">
        Explora el catálogo y guarda los productos que más te gusten.
      </p>
      <v-btn color="primary" variant="tonal" :to="{ name: 'home' }">
        Ir al catálogo
      </v-btn>
    </div>

    <!-- Grid -->
    <v-row v-else>
      <v-col
        v-for="product in favorites"
        :key="product.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <ProductCard :product="product" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { defineComponent, computed } from 'vue'
import { useStore } from 'vuex'
import ProductCard from '../components/ProductCard.vue'

export default defineComponent({
  name: 'FavoritesView',
  components: { ProductCard },

  setup() {
    const store = useStore()
    const favorites = computed(() => store.getters['favorites/allFavorites'])
    const favoritesCount = computed(() => store.getters['favorites/favoritesCount'])
    return { favorites, favoritesCount }
  },
})
</script>
