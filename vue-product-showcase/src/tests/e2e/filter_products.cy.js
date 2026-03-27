// tests/e2e/specs/filter_products.cy.js
// Prueba E2E: Usuario filtra productos y ve resultados
// Lección 4 — Vue Product Showcase

describe('Filtro de productos', () => {
  beforeEach(() => {
    // Interceptar la llamada a la API y responder con datos mock
    cy.intercept('GET', 'https://fakestoreapi.com/products', {
      fixture: 'products.json',
    }).as('getProducts')

    cy.visit('/')
    cy.wait('@getProducts')
  })

  it('carga el catálogo y muestra productos', () => {
    cy.get('[data-testid="home-view"]').should('exist')
    cy.get('[data-testid="product-card"]').should('have.length.greaterThan', 0)
  })

  it('filtra productos por categoría y muestra solo los correspondientes', () => {
    // Abrir el select de categoría
    cy.get('[data-testid="category-select"]').click()
    cy.contains("men's clothing").click()

    // Verificar que los chips de filtros activos aparecen
    cy.get('[data-testid="filter-bar"]').should('contain.text', "men's clothing")

    // Todos los productos visibles deben ser de esa categoría
    cy.get('[data-testid="product-card"]').each(($card) => {
      cy.wrap($card).should('contain.text', "men's clothing")
    })
  })

  it('busca productos por texto y muestra resultados correctos', () => {
    cy.get('[data-testid="search-input"]').type('jacket')

    cy.get('[data-testid="product-card"]').should('have.length.greaterThan', 0)
    cy.get('[data-testid="product-list"]').should('not.contain', 'Sin resultados')
  })

  it('muestra estado vacío cuando no hay coincidencias', () => {
    cy.get('[data-testid="search-input"]').type('xyzproductoquenoexiste123')
    cy.get('[data-testid="empty-state"]').should('be.visible')
  })

  it('limpia los filtros al hacer click en "Limpiar todo"', () => {
    // Aplicar filtro
    cy.get('[data-testid="search-input"]').type('jacket')
    cy.get('[data-testid="clear-filters-btn"]').click()

    // El input debe estar vacío
    cy.get('[data-testid="search-input"]').should('have.value', '')

    // Deben volver a aparecer todos los productos
    cy.get('[data-testid="product-card"]').should('have.length.greaterThan', 1)
  })

  it('navega al detalle del producto al hacer click en "Ver detalle"', () => {
    cy.get('[data-testid="view-detail-btn"]').first().click()
    cy.url().should('include', '/product/')
    cy.get('[data-testid="product-detail-view"]').should('exist')
  })

  it('puede agregar y quitar favoritos desde el catálogo', () => {
    cy.get('[data-testid="favorite-btn"]').first().click()
    // El contador del header debe incrementarse
    cy.get('[data-testid="app-header"]').should('contain', '1')

    // Quitar favorito
    cy.get('[data-testid="favorite-btn"]').first().click()
  })
})
