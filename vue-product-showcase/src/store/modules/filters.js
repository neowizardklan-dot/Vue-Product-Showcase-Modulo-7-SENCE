// store/modules/filters.js
export default {
  namespaced: true,

  state: () => ({
    selectedCategory: null,
    searchQuery: '',
    sortOrder: 'default',
  }),

  mutations: {
    SET_CATEGORY(state, category) {
      state.selectedCategory = category
    },
    SET_SEARCH(state, query) {
      state.searchQuery = query
    },
    SET_SORT(state, order) {
      state.sortOrder = order
    },
    CLEAR_FILTERS(state) {
      state.selectedCategory = null
      state.searchQuery = ''
      state.sortOrder = 'default'
    },
  },

  actions: {
    setCategory({ commit }, category) {
      commit('SET_CATEGORY', category)
    },
    setSearch({ commit }, query) {
      commit('SET_SEARCH', query)
    },
    setSort({ commit }, order) {
      commit('SET_SORT', order)
    },
    clearFilters({ commit }) {
      commit('CLEAR_FILTERS')
    },
  },

  getters: {
    hasActiveFilters: (state) =>
      !!state.selectedCategory || !!state.searchQuery.trim(),
    activeFiltersCount: (state) => {
      let count = 0
      if (state.selectedCategory) count++
      if (state.searchQuery.trim()) count++
      return count
    },
  },
}
