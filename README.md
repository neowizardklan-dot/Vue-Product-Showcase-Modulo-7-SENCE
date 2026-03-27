# 🛍️ Proyecto Vue Product Showcase MODULO 7-SENCE

<div align="center">

![Vue.js](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)
![Vuex](https://img.shields.io/badge/Vuex-4.x-35495E?style=for-the-badge&logo=vue.js&logoColor=white)
![Vuetify](https://img.shields.io/badge/Vuetify-3.x-1867C0?style=for-the-badge&logo=vuetify&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-1.x-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-27.x-C21325?style=for-the-badge&logo=jest&logoColor=white)
![Cypress](https://img.shields.io/badge/Cypress-13.x-17202C?style=for-the-badge&logo=cypress&logoColor=white)

</div>

---

<div align="center">

|                               📚 Módulo                               |            👨‍💻 Alumno            | 🏫 Institución |
| :-------------------------------------------------------------------: | :-----------------------------: | :------------: |
| **Módulo 7 — Desarrollo de Aplicaciones Front-End con Framework Vue** | **Guillermo San Martin Loncon** |   **Alkemy**   |

</div>

---

## 📋 Descripción general

**VueShop** es una aplicación de página única (**SPA** — _Single Page Application_) que funciona como catálogo interactivo de productos para un e-commerce ficticio. Fue desarrollada como proyecto integrador del **Módulo 7** del programa de Alkemy, aplicando todos los conceptos trabajados a lo largo de las 5 lecciones: componentes y ciclo de vida, consumo de API, manejo de estado global con Vuex, pruebas automatizadas e integración de librerías UI.

La aplicación consume la [FakeStore API](https://fakestoreapi.com/) — una API pública REST que expone 20 productos en 4 categorías — y permite al usuario **visualizar, buscar, filtrar, ordenar** y **guardar productos como favoritos**, con persistencia entre sesiones usando `localStorage`.

---

## 🗺️ Vistas de la aplicación

| Ruta           | Componente              | Descripción                                                    |
| :------------- | :---------------------- | :------------------------------------------------------------- |
| `/`            | `HomeView.vue`          | Catálogo principal con filtros, búsqueda y grilla de productos |
| `/product/:id` | `ProductDetailView.vue` | Detalle completo de un producto individual                     |
| `/favorites`   | `FavoritesView.vue`     | Lista de productos marcados como favoritos                     |
| `/*`           | `NotFoundView.vue`      | Página 404 para rutas inexistentes                             |

---

## ⚙️ Instalación y puesta en marcha

### Prerrequisitos

Antes de comenzar, asegurarse de tener instalado:

- **Node.js** versión 16 o superior → [descargar en nodejs.org](https://nodejs.org)
- **npm** versión 8 o superior (se instala junto con Node.js)

Verificar versiones instaladas:

```bash
node -v   # Ejemplo de salida esperada: v18.17.0
npm -v    # Ejemplo de salida esperada: 9.6.7
```

### Pasos de instalación

```bash
# 1. Clonar el repositorio desde GitHub
git clone https://github.com/tu-usuario/vue-product-showcase.git

# 2. Ingresar a la carpeta del proyecto
cd vue-product-showcase

# 3. Instalar todas las dependencias declaradas en package.json
#    Esto descarga: Vue, Vuex, Vue Router, Vuetify, Axios, Jest, Cypress, etc.
npm install

# 4. Levantar el servidor de desarrollo con hot-reload
#    (los cambios en el código se reflejan en el navegador automáticamente)
npm run serve
# → Abrir en el navegador: http://localhost:8080
```

### Compilar para producción

```bash
# Genera los archivos optimizados en la carpeta /dist
# Minimiza el código, aplica tree-shaking y optimiza assets
npm run build
```

---

## 🖥️ Scripts disponibles

| Comando             | Descripción                                                                        |
| :------------------ | :--------------------------------------------------------------------------------- |
| `npm run serve`     | Inicia el servidor de desarrollo en `http://localhost:8080` con recarga automática |
| `npm run build`     | Compila y minifica el proyecto para producción, generando la carpeta `/dist`       |
| `npm run test:unit` | Ejecuta las pruebas unitarias con Jest y muestra el reporte en consola             |
| `npm run test:e2e`  | Ejecuta las pruebas end-to-end con Cypress en modo headless                        |
| `npm run lint`      | Analiza el código con ESLint y reporta errores de estilo o sintaxis                |

---

## 📁 Estructura del proyecto

```
vue-product-showcase/
│
├── public/
│   └── index.html               ← Plantilla HTML base. Vue monta la app en <div id="app">
│
├── src/
│   │
│   ├── main.js                  ← Punto de entrada. Inicializa Vue, Vuex, Router y Vuetify
│   ├── App.vue                  ← Componente raíz. Contiene Header, router-view y Footer
│   │
│   ├── components/              ← Componentes reutilizables (no son vistas completas)
│   │   ├── AppHeader.vue        ← Barra de navegación: logo, links, contador de favoritos, toggle de tema
│   │   ├── AppFooter.vue        ← Pie de página con nombre del proyecto y tecnologías
│   │   ├── ProductCard.vue      ← Tarjeta individual de producto (imagen, título, precio, rating, favorito)
│   │   ├── ProductList.vue      ← Grilla de productos. Maneja estados: cargando / error / vacío / datos
│   │   └── FilterBar.vue        ← Barra de filtros: búsqueda por texto, categoría y ordenamiento
│   │
│   ├── views/                   ← Vistas completas asociadas a rutas del router
│   │   ├── HomeView.vue         ← Vista principal del catálogo
│   │   ├── ProductDetailView.vue← Vista detallada de un producto por su ID
│   │   ├── FavoritesView.vue    ← Vista con los productos guardados como favoritos
│   │   └── NotFoundView.vue     ← Vista 404 para rutas no encontradas
│   │
│   ├── store/                   ← Estado global de la aplicación con Vuex
│   │   ├── index.js             ← Store raíz: registra los módulos con namespaced
│   │   └── modules/
│   │       ├── products.js      ← Estado de productos: fetch, loading, error, getters con filtros aplicados
│   │       ├── filters.js       ← Estado de filtros: categoría seleccionada, texto buscado, orden
│   │       └── favorites.js     ← Estado de favoritos: persistencia en localStorage
│   │
│   ├── router/
│   │   └── index.js             ← Configuración de Vue Router: rutas, historial, meta títulos
│   │
│   └── tests/
│       ├── unit/
│       │   └── ProductCard.spec.js   ← 2 pruebas unitarias con Jest + Vue Test Utils
│       ├── e2e/
│       │   ├── filter_products.cy.js ← 1 prueba end-to-end con Cypress
│       │   └── fixtures/
│       │       └── products.json     ← Datos de productos simulados para las pruebas e2e
│       └── __mocks__/
│           ├── fileMock.js      ← Mock para archivos estáticos (imágenes, SVGs) en Jest
│           └── styleMock.js     ← Mock para archivos CSS/SCSS en Jest
│
├── cypress.config.js            ← Configuración de Cypress: baseUrl, rutas de specs y fixtures
├── jest.config.js               ← Configuración de Jest: transformadores, aliases, entorno jsdom
├── vue.config.js                ← Configuración del Vue CLI service (transpileDependencies)
├── babel.config.js              ← Configuración de Babel para compatibilidad ES moderno
└── package.json                 ← Dependencias, scripts y metadatos del proyecto
```

---

## 🏗️ Arquitectura y decisiones técnicas

### `main.js` — Punto de entrada de la aplicación

```js
import { createApp } from 'vue'; // Función principal de Vue 3 para crear la app
import App from './App.vue'; // Componente raíz que contiene toda la interfaz
import router from './router'; // Instancia del Vue Router ya configurado
import store from './store'; // Instancia del store Vuex ya configurado
import { createVuetify } from 'vuetify'; // Función de Vuetify 3 para crear el plugin UI
import * as components from 'vuetify/components'; // Importa TODOS los componentes (v-btn, v-card, etc.)
import * as directives from 'vuetify/directives'; // Importa TODAS las directivas (v-ripple, v-tooltip, etc.)
import 'vuetify/styles'; // Estilos base de Vuetify — OBLIGATORIO incluirlo
import '@mdi/font/css/materialdesignicons.css'; // Fuente de íconos Material Design (mdi-heart, mdi-cart, etc.)

// Se crea la instancia de Vuetify con dos temas personalizados:
// uno para modo claro y otro para modo oscuro.
// Los colores definidos aquí se convierten en variables CSS que
// todos los componentes de Vuetify usan automáticamente.
const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light', // Tema inicial al cargar la aplicación por primera vez
    themes: {
      light: {
        colors: {
          primary: '#1E3A5F', // Azul marino — color principal de botones y elementos destacados
          secondary: '#E8622A', // Naranja — color de acento para acciones y favoritos
          accent: '#F0A500', // Dorado — estrellas de rating
          background: '#F8F9FA', // Gris muy claro — fondo general de la app
          surface: '#FFFFFF', // Blanco — superficie de tarjetas y elementos elevados
          error: '#CF4040', // Rojo — alertas de error
          success: '#2D8A5E', // Verde — confirmaciones
        },
      },
      dark: {
        colors: {
          primary: '#4A90D9', // Azul claro — visible sobre fondos oscuros
          secondary: '#E8622A', // Naranja — se mantiene igual en ambos temas
          accent: '#F0A500', // Dorado — se mantiene igual
          background: '#0F1923', // Casi negro — fondo del modo oscuro
          surface: '#1A2535', // Azul muy oscuro — superficie de tarjetas en dark mode
          error: '#E57373', // Rojo claro — más visible sobre fondos oscuros
          success: '#66BB6A', // Verde claro — más visible sobre fondos oscuros
        },
      },
    },
  },
});

// Se registran los plugins en la instancia de Vue ANTES de montarla.
// El orden importa: store y router deben estar disponibles cuando los
// componentes se inicialicen.
const app = createApp(App);
app.use(store); // Habilita this.$store y useStore() en todos los componentes
app.use(router); // Habilita <router-view>, <router-link>, useRoute() y useRouter()
app.use(vuetify); // Habilita todos los componentes v-* y directivas de Vuetify
app.mount('#app'); // Inserta la app en el elemento <div id="app"> del index.html
```

---

### `App.vue` — Componente raíz

```vue
<template>
  <!--
    v-app es el componente contenedor OBLIGATORIO de Vuetify.
    Debe envolver TODA la aplicación.
    :theme="currentTheme" vincula dinámicamente el tema activo ('light' o 'dark').
    Cuando currentTheme cambia, Vuetify actualiza las variables CSS globalmente.
  -->
  <v-app :theme="currentTheme">
    <!--
      AppHeader recibe el evento personalizado 'toggle-theme'.
      Cuando el usuario hace click en el botón de tema dentro del Header,
      este emite el evento y App.vue ejecuta toggleTheme().
      Este patrón evita que el store tenga que gestionar el tema.
    -->
    <AppHeader @toggle-theme="toggleTheme" />

    <v-main>
      <!--
        router-view renderiza dinámicamente el componente asociado
        a la ruta activa en ese momento.
        v-slot="{ Component }" expone el componente actual para
        poder envolverlo en una transición animada.
      -->
      <router-view v-slot="{ Component }">
        <!--
          transition con name="fade" aplica las clases CSS:
          .fade-enter-active, .fade-leave-active, .fade-enter-from, .fade-leave-to
          mode="out-in" garantiza que el componente anterior salga ANTES
          de que el nuevo entre, evitando superposición visual.
        -->
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </v-main>

    <AppFooter />
  </v-app>
</template>

<script>
import { defineComponent, ref } from 'vue';

export default defineComponent({
  name: 'App',
  setup() {
    // ref() crea una variable reactiva.
    // Se lee desde localStorage para recordar la preferencia del usuario
    // entre recargas de página. Si no hay preferencia guardada, usa 'light'.
    const currentTheme = ref(localStorage.getItem('theme') || 'light');

    const toggleTheme = () => {
      // Alterna entre 'light' y 'dark' con un operador ternario
      currentTheme.value = currentTheme.value === 'light' ? 'dark' : 'light';
      // Persiste la preferencia en localStorage para futuras visitas
      localStorage.setItem('theme', currentTheme.value);
    };

    return { currentTheme, toggleTheme };
  },
});
</script>
```

---

## 📦 Lección 1 — Componentes y ciclo de vida

### `ProductCard.vue` — Componente reutilizable central

Es el componente más importante del proyecto. Recibe un producto vía `props` y lo renderiza como una tarjeta visual interactiva.

```vue
<script>
import { defineComponent, ref, computed, onMounted } from 'vue';
import { useStore } from 'vuex';

export default defineComponent({
  name: 'ProductCard',

  props: {
    // Props son la forma en que los componentes padre pasan datos a los hijos.
    // 'required: true' hace que Vue emita un warning si no se pasa el prop.
    // 'validator' es una función que retorna true/false para validar el valor recibido.
    product: {
      type: Object,
      required: true,
      validator: (p) => p.id !== undefined && p.title !== undefined,
    },
  },

  setup(props) {
    // useStore() es el composable de Vuex para acceder al store en la Composition API.
    // Equivale a this.$store en la Options API.
    const store = useStore();

    // ref() con valor inicial false para controlar el estado hover de la tarjeta.
    // Se usa en la plantilla con @mouseenter y @mouseleave.
    const isHovered = ref(false);

    // ────────────────────────────────────────────────────────────
    // CICLO DE VIDA: onMounted
    // ────────────────────────────────────────────────────────────
    // onMounted se ejecuta UNA SOLA VEZ, inmediatamente después de que
    // el componente es insertado en el DOM real del navegador.
    // Es el equivalente al hook 'mounted' de la Options API.
    //
    // ¿Por qué onMounted y no onCreated?
    // - onCreated/setup se ejecuta ANTES de que el componente esté en el DOM.
    //   Útil para inicializar datos reactivos.
    // - onMounted se ejecuta DESPUÉS de que el DOM está disponible.
    //   Útil para acceder a elementos del DOM o ejecutar efectos post-render.
    //
    // En este caso se usa para registrar en consola qué producto fue renderizado,
    // lo que es útil para depuración durante el desarrollo.
    onMounted(() => {
      console.log(`[ProductCard] Montado: "${props.product.title}" (id: ${props.product.id})`);
    });

    // computed() crea una propiedad derivada que:
    // 1. Se calcula automáticamente cuando cambian sus dependencias reactivas.
    // 2. Cachea el resultado — si las dependencias no cambiaron, no se recalcula.
    // 3. Es de solo lectura (no se puede asignar directamente).
    //
    // isFavorite consulta el getter del store que recibe el id del producto
    // y retorna true si ese id está en la lista de favoritos.
    const isFavorite = computed(() => store.getters['favorites/isFavorite'](props.product.id));

    // Limita el título a 50 caracteres para mantener el layout uniforme.
    // Si el título es más largo, agrega '…' al final (carácter Unicode de ellipsis).
    const truncatedTitle = computed(() => {
      const max = 50;
      return props.product.title?.length > max
        ? props.product.title.slice(0, max) + '…'
        : props.product.title;
    });

    // store.dispatch() envía una acción al store de Vuex.
    // Las acciones son la forma correcta de modificar el estado —
    // nunca se debe mutar el state directamente desde un componente.
    const toggleFavorite = () => {
      store.dispatch('favorites/toggleFavorite', props.product);
    };

    // Todo lo que se retorna desde setup() queda disponible en la plantilla.
    return { isHovered, isFavorite, truncatedTitle, toggleFavorite };
  },
});
</script>
```

### `ProductList.vue` — Grilla con manejo de estados

```vue
<template>
  <!--
    Este componente maneja 4 estados posibles de la UI con v-if / v-else-if / v-else.
    Solo se renderiza UN estado a la vez, en orden de prioridad:
    1. LOADING  → el store está cargando datos de la API
    2. ERROR    → ocurrió un error en la petición HTTP
    3. EMPTY    → la petición fue exitosa pero no hay resultados con los filtros activos
    4. DATOS    → hay productos para mostrar — se renderiza la grilla
  -->

  <!-- Estado 1: Cargando — muestra un spinner centrado -->
  <div v-if="loading">
    <v-progress-circular indeterminate color="primary" />
    <p>Cargando productos...</p>
  </div>

  <!--
    Estado 2: Error — muestra una alerta con el mensaje de error
    y un botón para reintentar la petición.
    data-testid es un atributo personalizado usado exclusivamente
    en las pruebas para encontrar elementos de forma estable.
  -->
  <v-alert v-else-if="error" type="error" data-testid="error-alert">
    {{ error }}
    <v-btn @click="retryLoad" data-testid="retry-btn">Reintentar</v-btn>
  </v-alert>

  <!-- Estado 3: Sin resultados — filtros activos sin coincidencias -->
  <div v-else-if="filteredProducts.length === 0" data-testid="empty-state">
    <p>No hay productos que coincidan con los filtros.</p>
    <v-btn @click="clearFilters">Limpiar filtros</v-btn>
  </div>

  <!-- Estado 4: Datos — grilla responsive de ProductCards -->
  <v-row v-else>
    <v-col v-for="product in filteredProducts" :key="product.id" cols="12" sm="6" md="4" lg="3">
      <!-- Se pasa cada producto como prop al componente hijo ProductCard -->
      <ProductCard :product="product" />
    </v-col>
  </v-row>
</template>

<script>
setup() {
  const store = useStore()

  // ────────────────────────────────────────────────────────────
  // CICLO DE VIDA: onMounted
  // ────────────────────────────────────────────────────────────
  // Al montar ProductList en el DOM, se dispara inmediatamente la
  // acción de Vuex que hace la petición HTTP a la API.
  // Esto garantiza que los datos se carguen cada vez que el usuario
  // navega a una vista que incluya este componente.
  onMounted(() => {
    store.dispatch('products/fetchProducts')
  })

  // Todos los datos se consumen desde el store mediante getters.
  // El componente NO llama a Axios directamente: esa responsabilidad
  // es del store (principio de separación de responsabilidades).
  const loading          = computed(() => store.getters['products/isLoading'])
  const error            = computed(() => store.getters['products/getError'])
  const filteredProducts = computed(() => store.getters['products/filteredProducts'])

  // retryLoad despacha nuevamente la acción de fetch para reintentar
  // en caso de que haya fallado por un problema de red temporal.
  const retryLoad   = () => store.dispatch('products/fetchProducts')
  const clearFilters = () => store.dispatch('filters/clearFilters')

  return { loading, error, filteredProducts, retryLoad, clearFilters }
}
</script>
```

---

## 🌐 Lección 2 — Consumo de datos desde una API

### `store/modules/products.js` — Fetch con Axios

```js
import axios from 'axios'

const API_URL = 'https://fakestoreapi.com/products'

// Las acciones de Vuex pueden ser asíncronas.
// El patrón correcto es: Acción (async) → commit Mutación (sync) → actualiza State
actions: {
  async fetchProducts({ commit }) {
    // Paso 1: Activar el estado de carga para mostrar el spinner en la UI
    commit('SET_LOADING', true)
    // Paso 2: Limpiar cualquier error anterior para no mostrar mensajes obsoletos
    commit('SET_ERROR', null)

    try {
      // axios.get() devuelve una Promesa.
      // Con async/await esperamos la resolución antes de continuar.
      // La desestructuración { data } extrae directamente el cuerpo de la respuesta HTTP.
      // Si la API responde con HTTP 2xx, data contiene el array de 20 productos.
      const { data } = await axios.get(API_URL)

      // Paso 3: Guardar los productos en el estado del store
      commit('SET_PRODUCTS', data)

    } catch (err) {
      // Si ocurre cualquier error (red caída, timeout, respuesta 4xx/5xx),
      // se captura aquí con try/catch.
      // El operador ?. (optional chaining) evita errores si err.response es undefined.
      const msg =
        err.response?.data?.message ||  // Mensaje del servidor (si lo envía)
        err.message ||                   // Mensaje genérico de Axios
        'Error desconocido al obtener productos'

      // Paso 4: Guardar el mensaje de error para mostrarlo en la UI
      commit('SET_ERROR', msg)
      console.error('[products/fetchProducts]', err)

    } finally {
      // finally se ejecuta SIEMPRE, tanto si hubo éxito como si hubo error.
      // Garantiza que el spinner se apague en todos los casos posibles.
      commit('SET_LOADING', false)
    }
  },
},
```

### `FilterBar.vue` — Filtros reactivos con sincronización bidireccional

```vue
<script>
setup() {
  // Los refs locales se inicializan con los valores actuales del store.
  // Esto hace que si el usuario recarga la página con filtros activos,
  // la UI refleje el estado correcto desde el inicio.
  const searchQuery      = ref(store.state.filters.searchQuery)
  const selectedCategory = ref(store.state.filters.selectedCategory)
  const sortOrder        = ref(store.state.filters.sortOrder || 'default')

  // Cada interacción del usuario dispara una acción al store.
  // El getter filteredProducts se recalcula automáticamente gracias
  // al sistema de reactividad de Vue + Vuex.
  const updateSearch   = (val) => store.dispatch('filters/setSearch', val || '')
  const updateCategory = (val) => store.dispatch('filters/setCategory', val)
  const updateSort     = (val) => store.dispatch('filters/setSort', val)

  // watch() observa una fuente reactiva y ejecuta un callback cuando cambia.
  // Aquí sincroniza los refs locales si el store cambia externamente,
  // por ejemplo al hacer click en "Limpiar todo" desde ProductList.
  // Sin estos watchers, los inputs mostrarían valores desactualizados.
  watch(
    () => store.state.filters.selectedCategory,
    (newValue) => { selectedCategory.value = newValue }
  )
  watch(
    () => store.state.filters.searchQuery,
    (newValue) => { searchQuery.value = newValue }
  )
}
</script>
```

---

## 🗄️ Lección 3 — Almacenamiento de estado con Vuex

### `store/index.js` — Store raíz

```js
import { createStore } from 'vuex';
import products from './modules/products';
import filters from './modules/filters';
import favorites from './modules/favorites';

export default createStore({
  // strict: true activa el modo estricto en desarrollo.
  // En modo estricto, Vue lanza un error si el state se muta
  // fuera de una mutación (por ejemplo, directamente desde un componente).
  // Se desactiva en producción para evitar el overhead de performance.
  strict: process.env.NODE_ENV !== 'production',

  modules: {
    products, // Accesible como store.state.products / store.getters['products/...']
    filters, // Accesible como store.state.filters  / store.dispatch('filters/...')
    favorites, // Accesible como store.state.favorites / store.commit('favorites/...')
  },
});
```

### `store/modules/filters.js` — Estado de filtros

```js
export default {
  namespaced: true, // Evita colisiones de nombres entre módulos.
  // Sin esto, SET_CATEGORY de products y de filters
  // serían indistinguibles.

  state: () => ({
    selectedCategory: null, // null = sin filtro de categoría activo
    searchQuery: '', // String vacío = sin búsqueda activa
    sortOrder: 'default', // Posibles valores: 'default' | 'price-asc' | 'price-desc' | 'rating-desc'
  }),

  // Las mutaciones son funciones SÍNCRONAS y PURAS.
  // Son la ÚNICA forma válida de modificar el state en Vuex (en modo strict).
  // Su nombre en UPPER_SNAKE_CASE es una convención del ecosistema Vuex.
  mutations: {
    SET_CATEGORY(state, category) {
      state.selectedCategory = category;
    },
    SET_SEARCH(state, query) {
      state.searchQuery = query;
    },
    SET_SORT(state, order) {
      state.sortOrder = order;
    },

    // CLEAR_FILTERS resetea todos los filtros a sus valores iniciales.
    // Se usa cuando el usuario hace click en "Limpiar todo" o en el
    // botón de "Limpiar filtros" del estado vacío.
    CLEAR_FILTERS(state) {
      state.selectedCategory = null;
      state.searchQuery = '';
      state.sortOrder = 'default';
    },
  },

  // Las acciones pueden ser asíncronas y contener lógica de negocio.
  // Aquí son simples delegadores hacia las mutaciones, pero en un proyecto
  // más complejo podrían incluir validaciones, logs o llamadas a otras acciones.
  actions: {
    setCategory({ commit }, category) {
      commit('SET_CATEGORY', category);
    },
    setSearch({ commit }, query) {
      commit('SET_SEARCH', query);
    },
    setSort({ commit }, order) {
      commit('SET_SORT', order);
    },
    clearFilters({ commit }) {
      commit('CLEAR_FILTERS');
    },
  },

  getters: {
    // Retorna true si hay al menos un filtro activo.
    // Usado en FilterBar para mostrar/ocultar el bloque de "Filtros activos".
    hasActiveFilters: (state) => !!state.selectedCategory || !!state.searchQuery.trim(),
  },
};
```

### `store/modules/favorites.js` — Favoritos con persistencia

```js
// ── PERSISTENCIA CON localStorage ────────────────────────────────────
// localStorage es un almacenamiento clave-valor del navegador.
// Características:
// - Persiste entre recargas de página y cierres del navegador
// - Almacena solo strings (se usa JSON.stringify/parse para objetos)
// - Límite de ~5MB por origen
// - Solo accesible desde el mismo dominio (same-origin policy)

const STORAGE_KEY = 'vueshop_favorites';

// Se ejecuta una vez al inicializar el módulo.
// Lee los favoritos guardados en sesiones anteriores.
const loadFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    // JSON.parse convierte el string almacenado de vuelta a array de objetos.
    // Si no hay datos guardados (null), retorna array vacío.
    return raw ? JSON.parse(raw) : [];
  } catch {
    // Si el JSON está malformado (dato corrupto), empieza con array vacío
    return [];
  }
};

// Se llama después de cada mutación que modifica la lista de favoritos.
const saveToStorage = (items) => {
  try {
    // JSON.stringify convierte el array de objetos a string para poder guardarlo
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn('[favorites] No se pudo guardar en localStorage', e);
  }
};

export default {
  namespaced: true,

  // El estado inicial carga los favoritos desde localStorage,
  // así están disponibles inmediatamente al iniciar la app.
  state: () => ({
    items: loadFromStorage(),
  }),

  mutations: {
    ADD_FAVORITE(state, product) {
      // find() verifica que el producto no esté ya en la lista (evita duplicados)
      if (!state.items.find((p) => p.id === product.id)) {
        state.items.push(product); // Agrega el producto al array reactivo
        saveToStorage(state.items); // Persiste el cambio en localStorage
      }
    },
    REMOVE_FAVORITE(state, productId) {
      // filter() crea un nuevo array excluyendo el producto con el id indicado.
      // IMPORTANTE: en Vue 3 + Vuex 4, asignar un nuevo array reactiva correctamente.
      state.items = state.items.filter((p) => p.id !== productId);
      saveToStorage(state.items);
    },
  },

  actions: {
    // toggleFavorite es la acción principal: agrega si no está, quita si ya está.
    // Recibe { commit, getters } del contexto del store y el producto como payload.
    toggleFavorite({ commit, getters }, product) {
      if (getters.isFavorite(product.id)) {
        commit('REMOVE_FAVORITE', product.id);
      } else {
        commit('ADD_FAVORITE', product);
      }
    },
  },

  getters: {
    allFavorites: (state) => state.items,
    favoritesCount: (state) => state.items.length,
    // Este getter retorna una FUNCIÓN que recibe un id.
    // Permite llamarlo con parámetro: store.getters['favorites/isFavorite'](productId)
    isFavorite: (state) => (id) => state.items.some((p) => p.id === id),
  },
};
```

### `store/modules/products.js` — Getter de filtrado centralizado

```js
getters: {
  // ── GETTER PRINCIPAL: filteredProducts ───────────────────────────
  // Este getter recibe tres parámetros:
  // - state:     estado del módulo products (items, loading, error)
  // - getters:   getters del mismo módulo
  // - rootState: estado GLOBAL de todos los módulos del store
  //
  // Gracias a rootState, este getter puede acceder a los filtros definidos
  // en el módulo 'filters' sin que los módulos estén acoplados entre sí.
  filteredProducts: (state, getters, rootState) => {
    const { selectedCategory, searchQuery, sortOrder } = rootState.filters

    // Se crea una COPIA del array con spread operator [...].
    // Nunca se muta state.items directamente, porque las mutaciones
    // de arrays como sort() modifican el array original.
    let result = [...state.items]

    // ── Filtro 1: por categoría ──────────────────────────────────
    // Comparación exacta de strings. Solo se aplica si hay categoría seleccionada.
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory)
    }

    // ── Filtro 2: por texto de búsqueda ──────────────────────────
    // Busca en el título Y en la descripción del producto.
    // toLowerCase() hace la búsqueda insensible a mayúsculas.
    // includes() retorna true si el string contiene la subcadena buscada.
    if (searchQuery?.trim()) {
      const q = searchQuery.trim().toLowerCase()
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q)
      )
    }

    // ── Ordenamiento ─────────────────────────────────────────────
    // sort() con función comparadora:
    // - Si retorna negativo: a va antes que b
    // - Si retorna positivo: b va antes que a
    // - Si retorna 0: mantiene el orden relativo
    if (sortOrder === 'price-asc')
      result.sort((a, b) => a.price - b.price)           // Menor precio primero
    else if (sortOrder === 'price-desc')
      result.sort((a, b) => b.price - a.price)           // Mayor precio primero
    else if (sortOrder === 'rating-desc')
      result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))  // Mejor valorados primero

    return result
  },

  // Getter para obtener un producto por su ID.
  // Number(id) convierte el parámetro a número porque los params de URL son strings.
  productById: (state) => (id) => state.items.find((p) => p.id === Number(id)),
},
```

---

### `router/index.js` — Configuración del enrutador

```js
import { createRouter, createWebHistory } from 'vue-router';

// createWebHistory usa la History API del navegador → URLs limpias (sin #)
// Ejemplo: http://localhost:8080/product/3
// Alternativa: createWebHashHistory → URLs con # (ej: http://localhost:8080/#/product/3)
// La diferencia es que con WebHistory el servidor debe estar configurado para
// redirigir todas las rutas a index.html (Vue CLI lo hace automáticamente en dev).
const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),

  routes: [
    {
      path: '/', // URL exacta que activa esta ruta
      name: 'home', // Nombre para usar con <router-link :to="{ name: 'home' }">
      component: HomeView, // Componente que se renderiza en <router-view>
      meta: { title: 'Catálogo de Productos' }, // Datos arbitrarios accesibles con route.meta
    },
    {
      path: '/product/:id', // :id es un segmento dinámico (parámetro de ruta)
      // Coincide con /product/1, /product/42, etc.
      name: 'product-detail',
      component: ProductDetailView,
      props: true, // Le pasa route.params directamente como props al componente
      // Así ProductDetailView recibe { id: '3' } como prop
    },
    {
      path: '/favorites',
      name: 'favorites',
      component: FavoritesView,
      meta: { title: 'Mis Favoritos' },
    },
    {
      // /:pathMatch(.*)*  es una expresión regular que captura CUALQUIER ruta
      // no definida en las reglas anteriores → página 404
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
    },
  ],

  // scrollBehavior controla la posición del scroll al navegar entre rutas.
  // Retornar { top: 0 } hace que la página vuelva al inicio en cada navegación.
  scrollBehavior: () => ({ top: 0 }),
});

// Navegation guard global: se ejecuta DESPUÉS de cada cambio de ruta exitoso.
// Aquí se usa para actualizar dinámicamente el <title> de la pestaña del navegador.
router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} | VueShop` : 'VueShop';
});

export default router;
```

---

## 🧪 Lección 4 — Pruebas automatizadas

### Pruebas unitarias — Jest + Vue Test Utils

**Archivo:** `src/tests/unit/ProductCard.spec.js`

Las pruebas unitarias verifican componentes de forma **aislada**, sin dependencias externas reales. Para lograrlo se usan:

- **Stubs**: versiones falsas simplificadas de componentes de Vuetify
- **Store de prueba**: un `createStore()` con datos controlados por el test

#### Test 1 — Render correcto de `<ProductCard>`

```js
// mockProduct simula los datos que normalmente vendrían de la API
const mockProduct = {
  id: 1,
  title: 'Camiseta de algodón premium',
  price: 29.99,
  category: "men's clothing",
  image: 'https://fakestoreapi.com/img/...',
  rating: { rate: 4.2, count: 130 },
};

// mount() renderiza el componente en un entorno de prueba (jsdom).
// global.plugins inyecta el store de prueba.
// global.stubs reemplaza los componentes de Vuetify con versiones simples
// que no requieren la instalación completa de Vuetify en los tests.
wrapper = mount(ProductCard, {
  props: { product: mockProduct },
  global: {
    plugins: [createTestStore()],
    stubs: {
      'v-card': { template: '<div data-testid="product-card"><slot /></div>' },
      'v-img': { template: '<img :src="src" :alt="alt" />', props: ['src', 'alt'] },
      // ... más stubs
    },
  },
});

it('renderiza el componente sin errores', () => {
  // exists() retorna true si el componente fue montado correctamente
  expect(wrapper.exists()).toBe(true);
});

it('muestra el título del producto', () => {
  // wrapper.text() retorna todo el texto visible del componente
  expect(wrapper.text()).toContain('Camiseta de algodón premium');
});

it('muestra el precio formateado correctamente', () => {
  // find() busca por selector CSS o por atributo data-testid
  const priceEl = wrapper.find('[data-testid="product-price"]');
  expect(priceEl.exists()).toBe(true); // Verifica que el elemento existe
  expect(priceEl.text()).toContain('29.99'); // Verifica el contenido de texto
});

it('trunca títulos largos a 50 caracteres más ellipsis', () => {
  // Se crea un título de 60 caracteres para forzar el truncado
  const longTitle = 'A'.repeat(60);
  // ... montar con longTitle ...
  // La computed truncatedTitle debe agregar '…' cuando supera 50 chars
  expect(wrapperLong.text()).toContain('…');
});
```

#### Test 2 — Respuesta visual ante error de API

```js
// Se crea un store que simula el estado de error
const createErrorStore = () => createStore({
  modules: {
    products: {
      namespaced: true,
      state: {
        items: [],
        loading: false,
        error: 'No se pudo conectar con el servidor', // ← Error inyectado
      },
      getters: {
        isLoading: (s) => s.loading,       // false → no muestra spinner
        getError:  (s) => s.error,         // string → activa el v-else-if del error
        filteredProducts: (s) => s.items,  // [] vacío
      },
      actions: { fetchProducts: jest.fn() }, // jest.fn() crea una función mock que no hace nada
    },
  },
})

it('muestra el alerta de error cuando el store tiene un error', () => {
  const wrapper = mount(ProductList, {
    global: { plugins: [createErrorStore()], stubs: { ... } },
  })
  // El data-testid="error-alert" debe existir en el DOM cuando hay error
  const errorAlert = wrapper.find('[data-testid="error-alert"]')
  expect(errorAlert.exists()).toBe(true)
  wrapper.unmount()  // Limpieza: desmonta para evitar efectos secundarios entre tests
})

it('NO muestra el alerta de error cuando no hay error', () => {
  // Store con loading: true y error: null → debe mostrar spinner, no alerta
  const wrapper = mount(ProductList, {
    global: { plugins: [createLoadingStore()], stubs: { ... } },
  })
  const errorAlert = wrapper.find('[data-testid="error-alert"]')
  expect(errorAlert.exists()).toBe(false) // El alerta NO debe estar presente
  wrapper.unmount()
})
```

**Ejecutar pruebas unitarias:**

```bash
# Ejecutar todas las pruebas unitarias
npm run test:unit

# Con reporte de cobertura de código (% de líneas, funciones y ramas probadas)
npm run test:unit -- --coverage
```

---

### Prueba end-to-end — Cypress

**Archivo:** `src/tests/e2e/filter_products.cy.js`

Las pruebas e2e simulan el comportamiento **real de un usuario** en el navegador. Cypress controla un navegador Chromium real y verifica que la aplicación funcione de extremo a extremo.

```js
describe('Filtro de productos', () => {
  beforeEach(() => {
    // cy.intercept intercepta las peticiones HTTP antes de que lleguen al servidor.
    // El segundo argumento reemplaza la respuesta real con los datos del fixture.
    // Esto hace las pruebas deterministas: no dependen de que la API externa
    // esté disponible, ni de que sus datos no cambien entre ejecuciones.
    cy.intercept('GET', 'https://fakestoreapi.com/products', {
      fixture: 'products.json', // Lee src/tests/e2e/fixtures/products.json
    }).as('getProducts'); // .as() asigna un alias para referenciar la intercepción

    cy.visit('/'); // Navega a la URL base configurada en cypress.config.js
    cy.wait('@getProducts'); // Espera a que la petición interceptada se complete
    // antes de continuar con el test
  });

  it('filtra productos por categoría y muestra solo los correspondientes', () => {
    // cy.get() selecciona elementos del DOM por selector CSS o data-testid
    cy.get('[data-testid="category-select"]').click();
    cy.contains("men's clothing").click(); // cy.contains() busca por texto visible

    // each() itera sobre todos los elementos que matchean el selector
    // y ejecuta el callback para cada uno con aserciones individuales
    cy.get('[data-testid="product-card"]').each(($card) => {
      cy.wrap($card).should('contain.text', "men's clothing");
    });
  });

  it('muestra estado vacío cuando no hay coincidencias', () => {
    // type() simula que el usuario escribe en el input
    cy.get('[data-testid="search-input"]').type('xyzproductoquenoexiste123');
    // should('be.visible') verifica que el elemento esté en el DOM Y sea visible
    cy.get('[data-testid="empty-state"]').should('be.visible');
  });

  it('limpia los filtros al hacer click en "Limpiar todo"', () => {
    cy.get('[data-testid="search-input"]').type('jacket');
    cy.get('[data-testid="clear-filters-btn"]').click();
    // have.value verifica el valor de un input
    cy.get('[data-testid="search-input"]').should('have.value', '');
    // have.length.greaterThan verifica que hay más de N elementos
    cy.get('[data-testid="product-card"]').should('have.length.greaterThan', 1);
  });

  it('navega al detalle del producto al hacer click en "Ver detalle"', () => {
    cy.get('[data-testid="view-detail-btn"]').first().click();
    // url() verifica la URL actual del navegador
    cy.url().should('include', '/product/');
    cy.get('[data-testid="product-detail-view"]').should('exist');
  });
});
```

**Ejecutar pruebas e2e:**

```bash
# Requiere que el servidor de desarrollo esté corriendo
npm run serve &  # & ejecuta en background (Linux/Mac) o abrir en otra terminal

# Modo headless — ideal para integración continua (CI/CD)
npm run test:e2e

# Modo interactivo — abre el navegador con la interfaz visual de Cypress
npx cypress open
```

---

## 🎨 Lección 5 — Librería UI: Vuetify 3

### ¿Por qué Vuetify?

| Criterio                      | Vuetify 3 | Element Plus | Bootstrap Vue |
| :---------------------------- | :-------: | :----------: | :-----------: |
| Diseño Material Design nativo |    ✅     |      ❌      |      ❌       |
| Sistema de temas claro/oscuro |    ✅     |      ✅      |      ❌       |
| Grid responsive integrado     |    ✅     |   Parcial    |      ✅       |
| Accesibilidad ARIA incluida   |    ✅     |   Parcial    |    Parcial    |
| Soporte Vue 3 completo        |    ✅     |      ✅      |   Limitado    |
| Comunidad activa              |  Grande   |    Grande    |     Menor     |

### Componentes de Vuetify utilizados

| Componente              | Ubicación                          | Propósito                                                     |
| :---------------------- | :--------------------------------- | :------------------------------------------------------------ |
| `<v-app>`               | `App.vue`                          | Contenedor obligatorio que aplica el tema globalmente         |
| `<v-app-bar>`           | `AppHeader.vue`                    | Barra de navegación superior con elevación                    |
| `<v-main>`              | `App.vue`                          | Área de contenido principal que respeta la altura del app-bar |
| `<v-footer>`            | `AppFooter.vue`                    | Pie de página de Vuetify                                      |
| `<v-container>`         | Vistas                             | Contenedor con padding horizontal y ancho máximo centrado     |
| `<v-row>` / `<v-col>`   | `ProductList.vue`, vistas          | Sistema de grid de 12 columnas responsive                     |
| `<v-card>`              | `ProductCard.vue`                  | Tarjeta con elevación configurable y bordes redondeados       |
| `<v-img>`               | `ProductCard.vue`                  | Imagen con lazy loading, placeholder de carga y slot de error |
| `<v-rating>`            | `ProductCard.vue`, detalle         | Estrellas de valoración con soporte de medios puntos          |
| `<v-chip>`              | `ProductCard.vue`, `FilterBar.vue` | Etiqueta compacta para categorías y filtros activos           |
| `<v-btn>`               | Todos                              | Botones con variantes: flat, tonal, outlined, text, icon      |
| `<v-text-field>`        | `FilterBar.vue`                    | Campo de texto con ícono, label flotante y botón de limpiar   |
| `<v-select>`            | `FilterBar.vue`                    | Dropdown con opciones, ícono y soporte de valor nulo          |
| `<v-alert>`             | `ProductList.vue`                  | Alerta con tipo (error, warning, success) y variante tonal    |
| `<v-progress-circular>` | `ProductList.vue`                  | Indicador de carga circular animado                           |
| `<v-badge>`             | `AppHeader.vue`                    | Contador flotante sobre el ícono de favoritos                 |

### Sistema de grid responsive

```vue
<!--
  El grid de Vuetify usa 12 columnas.
  Los breakpoints son: xs (0px), sm (600px), md (960px), lg (1280px), xl (1920px).

  En este proyecto:
  - mobile (xs): 1 columna → cada tarjeta ocupa el 100% del ancho
  - tablet pequeña (sm): 2 columnas → cada tarjeta ocupa el 50%
  - tablet/laptop (md): 3 columnas → cada tarjeta ocupa el 33%
  - desktop (lg+): 4 columnas → cada tarjeta ocupa el 25%
-->
<v-col
  cols="12"   <!-- Base (mobile): 12/12 columnas = 100% -->
  sm="6"      <!-- ≥600px: 6/12 columnas = 50% -->
  md="4"      <!-- ≥960px: 4/12 columnas = 33% -->
  lg="3"      <!-- ≥1280px: 3/12 columnas = 25% -->
>
  <ProductCard :product="product" />
</v-col>
```

### Justificación: ¿Por qué Vuetify y no Nuxt o Quasar?

**Vuetify 3** ✅ _(elegido para este proyecto)_
Cubre todas las necesidades de UI con un setup simple sobre Vue CLI. Permite concentrarse en la lógica sin overhead de configuración adicional. La elección ideal para una SPA sin requisitos de SSR.

**Nuxt** — Sería la elección correcta si el proyecto requiriera **SSR** (_Server-Side Rendering_) para mejorar el SEO o si la velocidad de carga inicial fuera crítica. Nuxt agrega una capa de servidor Node.js que pre-renderiza el HTML antes de enviarlo al cliente.

**Quasar** — Sería preferible si el mismo código fuente debiera compilarse para **web + móvil nativo (Capacitor/Cordova) + escritorio (Electron)**. Para un proyecto puramente web no justifica la complejidad adicional de configuración.

---

## 🌐 API utilizada

**FakeStore API** — `https://fakestoreapi.com/products`

API REST pública y gratuita, sin necesidad de autenticación ni API key. Devuelve 20 productos en 4 categorías.

### Estructura de un producto

```json
{
  "id": 1,
  "title": "Fjallraven - Foldsack No. 1 Backpack",
  "price": 109.95,
  "description": "Your perfect pack for everyday use and walks in the forest...",
  "category": "men's clothing",
  "image": "https://fakestoreapi.com/img/81fAn1hwomL._AC_UY879_.jpg",
  "rating": {
    "rate": 3.9, // Puntuación promedio del producto (0.0 a 5.0)
    "count": 120 // Cantidad total de valoraciones recibidas
  }
}
```

### Categorías disponibles

| Categoría API      | Descripción                                |
| :----------------- | :----------------------------------------- |
| `electronics`      | Discos duros, monitores, laptop, joysticks |
| `jewelery`         | Anillos, pulseras y joyería general        |
| `men's clothing`   | Remeras, camperas, mochilas masculinas     |
| `women's clothing` | Vestidos y ropa femenina                   |

---

## 📦 Dependencias del proyecto

### Producción

| Paquete      | Versión | Propósito                                                      |
| :----------- | :------ | :------------------------------------------------------------- |
| `vue`        | ^3.3.0  | Framework principal — Composition API y sistema de reactividad |
| `vuex`       | ^4.1.0  | Gestión de estado global centralizado con módulos              |
| `vue-router` | ^4.2.0  | Enrutamiento SPA con History API del navegador                 |
| `vuetify`    | ^3.4.0  | Librería de componentes UI Material Design para Vue 3          |
| `axios`      | ^1.6.0  | Cliente HTTP basado en Promesas para el consumo de la API      |
| `@mdi/font`  | ^7.3.67 | Fuente de íconos Material Design (más de 7000 íconos)          |

### Desarrollo

| Paquete            | Propósito                                                         |
| :----------------- | :---------------------------------------------------------------- |
| `@vue/cli-service` | Servidor de desarrollo, build y herramientas de Vue CLI           |
| `@vue/test-utils`  | Utilidades para montar y testear componentes Vue en Jest          |
| `jest`             | Framework de pruebas unitarias con sintaxis describe/it/expect    |
| `vue-jest`         | Transforma archivos `.vue` a JavaScript para que Jest los procese |
| `babel-jest`       | Transforma código ES6+ moderno a código compatible con Jest       |
| `cypress`          | Framework de pruebas end-to-end que controla un navegador real    |

---

## 📚 Referencias

- [Vue.js 3 — Documentación oficial](https://vuejs.org/)
- [Vuex 4 — Documentación oficial](https://vuex.vuejs.org/)
- [Vue Router 4 — Documentación oficial](https://router.vuejs.org/)
- [Vuetify 3 — Documentación oficial](https://vuetifyjs.com/)
- [Axios — Documentación oficial](https://axios-http.com/)
- [Vue Test Utils — Documentación oficial](https://test-utils.vuejs.org/)
- [Jest — Documentación oficial](https://jestjs.io/)
- [Cypress — Documentación oficial](https://www.cypress.io/)
- [FakeStore API](https://fakestoreapi.com/)

---

<div align="center">

---

### 🛍️ Proyecto Vue Product Showcase — Módulo 7

Desarrollado por **Guillermo San Martin Loncon**

_Alkemy · 2024_

---

</div>
