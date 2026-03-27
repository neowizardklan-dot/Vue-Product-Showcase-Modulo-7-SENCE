import { createStore } from 'vuex'
import products from './modules/products'
import filters from './modules/filters'
import favorites from './modules/favorites'

export default createStore({
  strict: process.env.NODE_ENV !== 'production',
  modules: {
    products,
    filters,
    favorites,
  },
})
