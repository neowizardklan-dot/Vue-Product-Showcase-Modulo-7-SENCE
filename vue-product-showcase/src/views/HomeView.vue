<template>
  <v-container class="py-6" data-testid="home-view">
    <!-- Hero section -->
    <div class="mb-8">
      <h1 class="text-h4 font-weight-bold mb-1">Catálogo de Productos</h1>
      <p class="text-body-1 text-medium-emphasis">
        {{ productCount }} productos disponibles
        <span v-if="hasActiveFilters">
          · {{ filteredCount }} resultados con filtros aplicados
        </span>
      </p>
    </div>

    <!-- Filtros -->
    <FilterBar />

    <!-- Lista de productos -->
    <ProductList />
  </v-container>
</template>

<script>
import { defineComponent, computed } from 'vue'
import { useStore } from 'vuex'
import ProductList from '../components/ProductList.vue'
import FilterBar from '../components/FilterBar.vue'

export default defineComponent({
  name: 'HomeView',
  components: { ProductList, FilterBar },

  setup() {
    const store = useStore()

    const productCount = computed(
      () => store.getters['products/allProducts'].length
    )
    const filteredCount = computed(
      () => store.getters['products/filteredProducts'].length
    )
    const hasActiveFilters = computed(
      () => store.getters['filters/hasActiveFilters']
    )

    return { productCount, filteredCount, hasActiveFilters }
  },
})
</script>
