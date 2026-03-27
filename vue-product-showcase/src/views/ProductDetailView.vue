<template>
  <v-container class="py-6" data-testid="product-detail-view">
    <!-- Botón volver -->
    <v-btn
      variant="text"
      prepend-icon="mdi-arrow-left"
      class="mb-6"
      @click="$router.back()"
    >
      Volver al catálogo
    </v-btn>

    <!-- Loading -->
    <div v-if="loading" class="d-flex justify-center py-16">
      <v-progress-circular indeterminate color="primary" size="64" />
    </div>

    <!-- Error -->
    <v-alert v-else-if="!product" type="warning" variant="tonal" rounded="lg">
      Producto no encontrado.
      <template #append>
        <v-btn variant="text" :to="{ name: 'home' }">Ir al catálogo</v-btn>
      </template>
    </v-alert>

    <!-- Detalle -->
    <v-row v-else>
      <v-col cols="12" md="5">
        <v-card rounded="xl" elevation="2">
          <v-img
            :src="product.image"
            :alt="product.title"
            height="400"
            contain
            class="pa-6 bg-white"
          />
        </v-card>
      </v-col>

      <v-col cols="12" md="7">
        <v-chip color="primary" size="small" label class="mb-3 text-capitalize">
          {{ product.category }}
        </v-chip>

        <h1 class="text-h5 font-weight-bold mb-4">{{ product.title }}</h1>

        <div class="d-flex align-center gap-3 mb-4">
          <v-rating
            :model-value="product.rating?.rate"
            density="compact"
            color="accent"
            half-increments
            readonly
          />
          <span class="text-body-2 text-medium-emphasis">
            {{ product.rating?.rate }} / 5 · {{ product.rating?.count }} valoraciones
          </span>
        </div>

        <div class="text-h4 font-weight-bold text-primary mb-6">
          ${{ product.price?.toFixed(2) }}
        </div>

        <p class="text-body-1 mb-6 text-medium-emphasis" style="line-height:1.8">
          {{ product.description }}
        </p>

        <div class="d-flex gap-3">
          <v-btn
            color="primary"
            size="large"
            prepend-icon="mdi-cart-plus"
            rounded="pill"
            min-width="180"
          >
            Agregar al carrito
          </v-btn>

          <v-btn
            :color="isFavorite ? 'secondary' : 'default'"
            :variant="isFavorite ? 'flat' : 'outlined'"
            size="large"
            :icon="isFavorite ? 'mdi-heart' : 'mdi-heart-outline'"
            rounded="pill"
            @click="toggleFavorite"
            :aria-label="isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'"
          />
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { defineComponent, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from 'vuex'

export default defineComponent({
  name: 'ProductDetailView',

  setup() {
    const route = useRoute()
    const store = useStore()

    onMounted(() => {
      if (store.getters['products/allProducts'].length === 0) {
        store.dispatch('products/fetchProducts')
      }
    })

    const loading = computed(() => store.getters['products/isLoading'])
    const product = computed(() =>
      store.getters['products/productById'](route.params.id)
    )
    const isFavorite = computed(() =>
      product.value
        ? store.getters['favorites/isFavorite'](product.value.id)
        : false
    )

    const toggleFavorite = () => {
      if (product.value) {
        store.dispatch('favorites/toggleFavorite', product.value)
      }
    }

    return { loading, product, isFavorite, toggleFavorite }
  },
})
</script>
