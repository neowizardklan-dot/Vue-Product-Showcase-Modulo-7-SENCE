<template>
  <div data-testid="product-list">
    <!-- Estado de carga -->
    <div v-if="loading" class="d-flex flex-column align-center py-16 gap-4">
      <v-progress-circular indeterminate color="primary" size="56" />
      <p class="text-body-1 text-medium-emphasis">Cargando productos...</p>
    </div>

    <!-- Estado de error -->
    <v-alert
      v-else-if="error"
      type="error"
      variant="tonal"
      class="mb-6"
      rounded="lg"
      data-testid="error-alert"
    >
      <template #title>Error al cargar productos</template>
      {{ error }}
      <template #append>
        <v-btn
          variant="text"
          size="small"
          @click="retryLoad"
          data-testid="retry-btn"
        >
          Reintentar
        </v-btn>
      </template>
    </v-alert>

    <!-- Estado vacío -->
    <div
      v-else-if="filteredProducts.length === 0"
      class="d-flex flex-column align-center py-16 gap-3"
      data-testid="empty-state"
    >
      <v-icon size="64" color="grey-lighten-1">mdi-package-variant-remove</v-icon>
      <h3 class="text-h6 text-medium-emphasis">Sin resultados</h3>
      <p class="text-body-2 text-disabled text-center" style="max-width:300px">
        No hay productos que coincidan con los filtros seleccionados.
      </p>
      <v-btn variant="tonal" color="primary" @click="clearFilters">
        Limpiar filtros
      </v-btn>
    </div>

    <!-- Grid de productos -->
    <v-row v-else>
      <v-col
        v-for="product in filteredProducts"
        :key="product.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <ProductCard :product="product" />
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { defineComponent, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import ProductCard from './ProductCard.vue'

export default defineComponent({
  name: 'ProductList',
  components: { ProductCard },

  setup() {
    const store = useStore()

    // Ciclo de vida: mounted — carga productos al montar
    onMounted(() => {
      store.dispatch('products/fetchProducts')
    })

    const loading = computed(() => store.getters['products/isLoading'])
    const error = computed(() => store.getters['products/getError'])
    const filteredProducts = computed(
      () => store.getters['products/filteredProducts']
    )

    const retryLoad = () => store.dispatch('products/fetchProducts')
    const clearFilters = () => store.dispatch('filters/clearFilters')

    return { loading, error, filteredProducts, retryLoad, clearFilters }
  },
})
</script>
