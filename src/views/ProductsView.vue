<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from '../i18n'
import { img, products, categories } from '../data'
import PageBanner from '../components/PageBanner.vue'

const { t, pick, locale } = useI18n()
const route = useRoute()
const router = useRouter()

const activeCat = computed(() => {
  const cat = String(route.query.cat || 'all')
  return categories.some((c) => c.id === cat) ? cat : 'all'
})

const filtered = computed(() => {
  if (activeCat.value === 'all') return products
  return products.filter((p) => p.category === activeCat.value)
})

function setCat(id) {
  router.replace({ path: '/products', query: id === 'all' ? {} : { cat: id } })
}
</script>

<template>
  <div>
    <PageBanner :title="t('pages.products.title')" banner="cp_bj1.jpg" />
    <section class="section">
      <div class="container">
        <p class="page-intro">{{ t('pages.products.intro') }}</p>
        <div class="filter-bar">
          <button
            v-for="c in categories"
            :key="c.id"
            type="button"
            class="filter-btn"
            :class="{ active: activeCat === c.id }"
            @click="setCat(c.id)"
          >{{ c.name[locale] }}</button>
        </div>

        <div v-if="filtered.length" class="product-grid product-grid-page">
          <RouterLink v-for="p in filtered" :key="p.id" :to="`/products/${p.id}`" class="product-card">
            <div class="product-thumb">
              <img :src="img(p.image)" :alt="pick(p.name)" loading="lazy" />
            </div>
            <div class="product-meta">
              <h3>{{ pick(p.name) }}</h3>
              <span>{{ t('common.detail') }}</span>
            </div>
          </RouterLink>
        </div>
        <p v-else class="empty-state">{{ t('pages.products.empty') }}</p>
      </div>
    </section>
  </div>
</template>
