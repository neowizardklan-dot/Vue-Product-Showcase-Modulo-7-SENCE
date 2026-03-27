// store/modules/products.js
import axios from 'axios'

const API_URL = 'https://fakestoreapi.com/products'

export default {
  namespaced: true,

  state: () => ({
    items: [],
    loading: false,
    error: null,
    categories: [],
  }),

  mutations: {
    SET_PRODUCTS(state, products) {
      state.items = products
      // Extraer categorías únicas
      state.categories = [...new Set(products.map((p) => p.category))]
    },
    SET_LOADING(state, value) {
      state.loading = value
    },
    SET_ERROR(state, message) {
      state.error = message
    },
  },

  actions: {
    async fetchProducts({ commit }) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        const { data } = await axios.get(API_URL)
        commit('SET_PRODUCTS', data)
      } catch (err) {
        const msg =
          err.response?.data?.message ||
          err.message ||
          'Error desconocido al obtener productos'
        commit('SET_ERROR', msg)
        console.error('[products/fetchProducts]', err)
      } finally {
        commit('SET_LOADING', false)
      }
    },
  },

  getters: {
    allProducts: (state) => state.items,
    allCategories: (state) => state.categories,
    isLoading: (state) => state.loading,
    getError: (state) => state.error,

    // Getter computado: aplica filtros y ordenamiento desde el módulo filters
    filteredProducts: (state, getters, rootState) => {
      const { selectedCategory, searchQuery, sortOrder } = rootState.filters
      let result = [...state.items]

      if (selectedCategory) {
        result = result.filter((p) => p.category === selectedCategory)
      }

      if (searchQuery?.trim()) {
        const q = searchQuery.trim().toLowerCase()
        result = result.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.description?.toLowerCase().includes(q)
        )
      }

      if (sortOrder === 'price-asc') {
        result.sort((a, b) => a.price - b.price)
      } else if (sortOrder === 'price-desc') {
        result.sort((a, b) => b.price - a.price)
      } else if (sortOrder === 'rating-desc') {
        result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
      }

      return result
    },

    productById: (state) => (id) =>
      state.items.find((p) => p.id === Number(id)),
  },
}
