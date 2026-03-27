// store/modules/favorites.js

const STORAGE_KEY = 'vueshop_favorites'

const loadFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const saveToStorage = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch (e) {
    console.warn('[favorites] No se pudo guardar en localStorage', e)
  }
}

export default {
  namespaced: true,

  state: () => ({
    items: loadFromStorage(),
  }),

  mutations: {
    ADD_FAVORITE(state, product) {
      if (!state.items.find((p) => p.id === product.id)) {
        state.items.push(product)
        saveToStorage(state.items)
      }
    },
    REMOVE_FAVORITE(state, productId) {
      state.items = state.items.filter((p) => p.id !== productId)
      saveToStorage(state.items)
    },
  },

  actions: {
    toggleFavorite({ commit, getters }, product) {
      if (getters.isFavorite(product.id)) {
        commit('REMOVE_FAVORITE', product.id)
      } else {
        commit('ADD_FAVORITE', product)
      }
    },
    removeFavorite({ commit }, productId) {
      commit('REMOVE_FAVORITE', productId)
    },
  },

  getters: {
    allFavorites: (state) => state.items,
    favoritesCount: (state) => state.items.length,
    isFavorite: (state) => (id) => state.items.some((p) => p.id === id),
  },
}
