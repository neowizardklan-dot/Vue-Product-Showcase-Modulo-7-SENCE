<template>
  <v-card class="mb-6" rounded="lg" elevation="1" data-testid="filter-bar">
    <v-card-text class="pa-4">
      <v-row align="center" dense>
        <!-- Buscador -->
        <v-col cols="12" sm="5">
          <v-text-field
            v-model="searchQuery"
            label="Buscar productos..."
            prepend-inner-icon="mdi-magnify"
            variant="outlined"
            density="compact"
            clearable
            hide-details
            data-testid="search-input"
            @update:model-value="updateSearch"
          />
        </v-col>

        <!-- Filtro por categoría -->
        <v-col cols="12" sm="4">
          <v-select
            v-model="selectedCategory"
            :items="categoryOptions"
            label="Categoría"
            prepend-inner-icon="mdi-tag"
            variant="outlined"
            density="compact"
            clearable
            hide-details
            data-testid="category-select"
            @update:model-value="updateCategory"
          />
        </v-col>

        <!-- Ordenar por precio -->
        <v-col cols="12" sm="3">
          <v-select
            v-model="sortOrder"
            :items="sortOptions"
            label="Ordenar por"
            prepend-inner-icon="mdi-sort"
            variant="outlined"
            density="compact"
            hide-details
            data-testid="sort-select"
            @update:model-value="updateSort"
          />
        </v-col>
      </v-row>

      <!-- Chips de filtros activos -->
      <div v-if="hasActiveFilters" class="mt-3 d-flex align-center gap-2 flex-wrap">
        <span class="text-caption text-medium-emphasis">Filtros activos:</span>
        <v-chip
          v-if="activeCategory"
          size="small"
          closable
          color="primary"
          @click:close="clearCategory"
        >
          {{ activeCategory }}
        </v-chip>
        <v-chip
          v-if="activeSearch"
          size="small"
          closable
          color="secondary"
          @click:close="clearSearch"
        >
          "{{ activeSearch }}"
        </v-chip>
        <v-btn
          size="x-small"
          variant="text"
          @click="clearAll"
          data-testid="clear-filters-btn"
        >
          Limpiar todo
        </v-btn>
      </div>
    </v-card-text>
  </v-card>
</template>

<script>
import { defineComponent, ref, computed, watch } from 'vue'
import { useStore } from 'vuex'

export default defineComponent({
  name: 'FilterBar',

  setup() {
    const store = useStore()

    const searchQuery = ref(store.state.filters.searchQuery)
    const selectedCategory = ref(store.state.filters.selectedCategory)
    const sortOrder = ref(store.state.filters.sortOrder || 'default')

    const categories = computed(() => store.getters['products/allCategories'])
    const activeCategory = computed(() => store.state.filters.selectedCategory)
    const activeSearch = computed(() => store.state.filters.searchQuery)

    const categoryOptions = computed(() => [
      { title: 'Todas las categorías', value: null },
      ...categories.value.map((c) => ({
        title: c.charAt(0).toUpperCase() + c.slice(1),
        value: c,
      })),
    ])

    const sortOptions = [
      { title: 'Por defecto', value: 'default' },
      { title: 'Precio: menor a mayor', value: 'price-asc' },
      { title: 'Precio: mayor a menor', value: 'price-desc' },
      { title: 'Mejor valorados', value: 'rating-desc' },
    ]

    const hasActiveFilters = computed(
      () => !!activeCategory.value || !!activeSearch.value
    )

    const updateSearch = (val) =>
      store.dispatch('filters/setSearch', val || '')
    const updateCategory = (val) =>
      store.dispatch('filters/setCategory', val)
    const updateSort = (val) => store.dispatch('filters/setSort', val)

    const clearCategory = () => {
      selectedCategory.value = null
      store.dispatch('filters/setCategory', null)
    }
    const clearSearch = () => {
      searchQuery.value = ''
      store.dispatch('filters/setSearch', '')
    }
    const clearAll = () => {
      searchQuery.value = ''
      selectedCategory.value = null
      sortOrder.value = 'default'
      store.dispatch('filters/clearFilters')
    }

    // Sincronizar desde store si cambia externamente
    watch(
      () => store.state.filters.selectedCategory,
      (v) => { selectedCategory.value = v }
    )
    watch(
      () => store.state.filters.searchQuery,
      (v) => { searchQuery.value = v }
    )

    return {
      searchQuery,
      selectedCategory,
      sortOrder,
      categoryOptions,
      sortOptions,
      activeCategory,
      activeSearch,
      hasActiveFilters,
      updateSearch,
      updateCategory,
      updateSort,
      clearCategory,
      clearSearch,
      clearAll,
    }
  },
})
</script>
