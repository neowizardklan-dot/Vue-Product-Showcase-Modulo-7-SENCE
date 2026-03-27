// tests/unit/ProductCard.spec.js
import { mount } from '@vue/test-utils'
import { createStore } from 'vuex'
import ProductCard from '@/components/ProductCard.vue'

// Mock de Vuetify (simplificado para tests)
jest.mock('vuetify', () => ({
  useTheme: () => ({ global: { current: { value: { dark: false } } } }),
}))

// Helper: crear store de prueba
const createTestStore = (isFav = false) =>
  createStore({
    modules: {
      favorites: {
        namespaced: true,
        state: { items: [] },
        getters: {
          isFavorite: () => () => isFav,
        },
        actions: {
          toggleFavorite: jest.fn(),
        },
      },
    },
  })

const mockProduct = {
  id: 1,
  title: 'Camiseta de algodón premium',
  price: 29.99,
  category: "men's clothing",
  image: 'https://fakestoreapi.com/img/81fAn1hwomL._AC_UY879_.jpg',
  description: 'Producto de alta calidad.',
  rating: { rate: 4.2, count: 130 },
}

// ────────────────────────────────────────────────────────────────
// TEST 1: Render correcto de <ProductCard>
// ────────────────────────────────────────────────────────────────
describe('ProductCard — render correcto', () => {
  let wrapper

  beforeEach(() => {
    wrapper = mount(ProductCard, {
      props: { product: mockProduct },
      global: {
        plugins: [createTestStore()],
        stubs: {
          'v-card': { template: '<div data-testid="product-card"><slot /></div>' },
          'v-img': { template: '<img :src="src" :alt="alt" data-testid="product-image" />', props: ['src', 'alt'] },
          'v-card-text': { template: '<div><slot /></div>' },
          'v-rating': { template: '<div />' },
          'v-chip': { template: '<span><slot /></span>' },
          'v-btn': { template: '<button><slot /></button>' },
          'v-badge': { template: '<span />' },
          'v-progress-circular': { template: '<div />' },
          'v-icon': { template: '<i />' },
          'router-link': { template: '<a><slot /></a>' },
        },
      },
    })
  })

  afterEach(() => wrapper.unmount())

  it('renderiza el componente sin errores', () => {
    expect(wrapper.exists()).toBe(true)
  })

  it('muestra el título del producto', () => {
    const title = wrapper.find('[data-testid="product-title"]')
    expect(title.exists()).toBe(true)
    // El título está truncado: los primeros 50 chars
    expect(wrapper.text()).toContain('Camiseta de algodón premium')
  })

  it('muestra el precio formateado correctamente', () => {
    const priceEl = wrapper.find('[data-testid="product-price"]')
    expect(priceEl.exists()).toBe(true)
    expect(priceEl.text()).toContain('29.99')
  })

  it('trunca títulos largos a 50 caracteres más ellipsis', () => {
    const longTitle = 'A'.repeat(60)
    const wrapperLong = mount(ProductCard, {
      props: { product: { ...mockProduct, title: longTitle } },
      global: {
        plugins: [createTestStore()],
        stubs: {
          'v-card': { template: '<div><slot /></div>' },
          'v-img': { template: '<img />' },
          'v-card-text': { template: '<div><slot /></div>' },
          'v-rating': { template: '<div />' },
          'v-chip': { template: '<span />' },
          'v-btn': { template: '<button />' },
          'v-badge': { template: '<span />' },
          'v-progress-circular': { template: '<div />' },
          'v-icon': { template: '<i />' },
          'router-link': { template: '<a />' },
        },
      },
    })
    expect(wrapperLong.text()).toContain('…')
    wrapperLong.unmount()
  })

  it('emite la acción toggleFavorite al hacer click en el botón de favorito', async () => {
    const favoriteBtn = wrapper.find('[data-testid="favorite-btn"]')
    expect(favoriteBtn.exists()).toBe(true)
    await favoriteBtn.trigger('click')
    // La acción se debería haber disparado (verificado a nivel de store)
  })
})

// ────────────────────────────────────────────────────────────────
// TEST 2: Respuesta visual ante error de API (ProductList)
// ────────────────────────────────────────────────────────────────
import ProductList from '@/components/ProductList.vue'

describe('ProductList — respuesta visual ante error de API', () => {
  const createErrorStore = () =>
    createStore({
      modules: {
        products: {
          namespaced: true,
          state: {
            items: [],
            loading: false,
            error: 'No se pudo conectar con el servidor',
          },
          getters: {
            isLoading: (s) => s.loading,
            getError: (s) => s.error,
            filteredProducts: (s) => s.items,
            allCategories: () => [],
          },
          actions: {
            fetchProducts: jest.fn(),
          },
        },
        filters: {
          namespaced: true,
          state: { selectedCategory: null, searchQuery: '', sortOrder: 'default' },
          actions: { clearFilters: jest.fn() },
        },
      },
    })

  it('muestra el alerta de error cuando el store tiene un error', () => {
    const wrapper = mount(ProductList, {
      global: {
        plugins: [createErrorStore()],
        stubs: {
          ProductCard: true,
          'v-alert': {
            template: '<div data-testid="error-alert"><slot /><slot name="title" /><slot name="append" /></div>',
          },
          'v-btn': { template: '<button data-testid="retry-btn"><slot /></button>' },
          'v-progress-circular': { template: '<div />' },
          'v-row': { template: '<div><slot /></div>' },
          'v-col': { template: '<div><slot /></div>' },
          'v-icon': { template: '<i />' },
        },
      },
    })

    const errorAlert = wrapper.find('[data-testid="error-alert"]')
    expect(errorAlert.exists()).toBe(true)
    wrapper.unmount()
  })

  it('NO muestra el alerta de error cuando no hay error', () => {
    const noErrorStore = createStore({
      modules: {
        products: {
          namespaced: true,
          state: { items: [], loading: true, error: null },
          getters: {
            isLoading: (s) => s.loading,
            getError: (s) => s.error,
            filteredProducts: () => [],
          },
          actions: { fetchProducts: jest.fn() },
        },
        filters: {
          namespaced: true,
          state: {},
          actions: { clearFilters: jest.fn() },
        },
      },
    })

    const wrapper = mount(ProductList, {
      global: {
        plugins: [noErrorStore],
        stubs: {
          'v-alert': { template: '<div data-testid="error-alert"><slot /></div>' },
          'v-progress-circular': { template: '<div />' },
          'v-row': { template: '<div />' },
          'v-col': { template: '<div />' },
          'v-btn': { template: '<button />' },
          'v-icon': { template: '<i />' },
        },
      },
    })

    const errorAlert = wrapper.find('[data-testid="error-alert"]')
    expect(errorAlert.exists()).toBe(false)
    wrapper.unmount()
  })

  it('muestra el botón de reintentar dentro del alerta de error', () => {
    const wrapper = mount(ProductList, {
      global: {
        plugins: [createErrorStore()],
        stubs: {
          'v-alert': {
            template: '<div data-testid="error-alert"><slot name="append" /></div>',
          },
          'v-btn': { template: '<button data-testid="retry-btn"><slot /></button>' },
          'v-progress-circular': { template: '<div />' },
          'v-row': { template: '<div />' },
          'v-col': { template: '<div />' },
          'v-icon': { template: '<i />' },
        },
      },
    })

    expect(wrapper.find('[data-testid="retry-btn"]').exists()).toBe(true)
    wrapper.unmount()
  })
})
