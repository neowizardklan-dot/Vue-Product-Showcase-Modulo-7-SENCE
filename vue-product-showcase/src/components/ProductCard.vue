<template>
  <v-card
    class="product-card h-100"
    :elevation="isHovered ? 8 : 2"
    rounded="lg"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    data-testid="product-card"
  >
    <!-- Imagen del producto -->
    <div class="product-image-wrapper">
      <v-img
        :src="product.image"
        :alt="product.title"
        height="220"
        cover
        class="product-image"
        data-testid="product-image"
      >
        <template #placeholder>
          <div class="d-flex align-center justify-center fill-height">
            <v-progress-circular indeterminate color="primary" />
          </div>
        </template>
        <template #error>
          <div class="d-flex align-center justify-center fill-height bg-grey-lighten-3">
            <v-icon size="48" color="grey">mdi-image-broken-variant</v-icon>
          </div>
        </template>
      </v-img>

      <!-- Badge de categoría -->
      <v-chip
        class="category-badge"
        color="primary"
        size="small"
        label
      >
        {{ product.category }}
      </v-chip>

      <!-- Botón favorito -->
      <v-btn
        :icon="isFavorite ? 'mdi-heart' : 'mdi-heart-outline'"
        :color="isFavorite ? 'secondary' : 'white'"
        variant="flat"
        size="small"
        class="favorite-btn"
        @click.stop="toggleFavorite"
        :aria-label="isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'"
        data-testid="favorite-btn"
      />
    </div>

    <!-- Contenido -->
    <v-card-text class="pa-4">
      <h3
        class="product-title text-body-1 font-weight-bold mb-1"
        :title="product.title"
        data-testid="product-title"
      >
        {{ truncatedTitle }}
      </h3>

      <!-- Rating -->
      <div class="d-flex align-center gap-1 mb-2">
        <v-rating
          :model-value="product.rating?.rate || 0"
          density="compact"
          size="small"
          color="accent"
          half-increments
          readonly
        />
        <span class="text-caption text-medium-emphasis">
          ({{ product.rating?.count || 0 }})
        </span>
      </div>

      <!-- Precio -->
      <div class="d-flex align-center justify-space-between">
        <span
          class="text-h6 font-weight-bold text-primary"
          data-testid="product-price"
        >
          ${{ product.price?.toFixed(2) }}
        </span>
        <v-btn
          color="primary"
          variant="tonal"
          size="small"
          rounded="pill"
          :to="{ name: 'product-detail', params: { id: product.id } }"
          data-testid="view-detail-btn"
        >
          Ver detalle
        </v-btn>
      </div>
    </v-card-text>
  </v-card>
</template>

<script>
import { defineComponent, ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'

export default defineComponent({
  name: 'ProductCard',

  props: {
    product: {
      type: Object,
      required: true,
      validator: (p) => p.id !== undefined && p.title !== undefined,
    },
  },

  setup(props) {
    const store = useStore()
    const isHovered = ref(false)

    // Ciclo de vida: mounted — registra visualización del producto
    onMounted(() => {
      console.log(`[ProductCard] Montado: "${props.product.title}" (id: ${props.product.id})`)
    })

    const isFavorite = computed(() =>
      store.getters['favorites/isFavorite'](props.product.id)
    )

    const truncatedTitle = computed(() => {
      const max = 50
      return props.product.title?.length > max
        ? props.product.title.slice(0, max) + '…'
        : props.product.title
    })

    const toggleFavorite = () => {
      store.dispatch('favorites/toggleFavorite', props.product)
    }

    return { isHovered, isFavorite, truncatedTitle, toggleFavorite }
  },
})
</script>

<style scoped>
.product-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
}
.product-card:hover {
  transform: translateY(-4px);
}
.product-image-wrapper {
  position: relative;
}
.product-image {
  background-color: #f5f5f5;
}
.category-badge {
  position: absolute;
  bottom: 10px;
  left: 10px;
  text-transform: capitalize;
}
.favorite-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(255,255,255,0.9) !important;
}
.product-title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.8em;
}
</style>
