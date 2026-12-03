<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '../i18n'
import { img, products, categories } from '../data'
import PageBanner from '../components/PageBanner.vue'

const { t, pick, locale } = useI18n()
const route = useRoute()

const product = computed(() => products.find((p) => p.id === route.params.id))
const category = computed(() => categories.find((c) => c.id === product.value?.category))
const related = computed(() => {
  if (!product.value) return []
  const same = products.filter((p) => p.category === product.value.category && p.id !== product.value.id)
  const others = products.filter((p) => p.category !== product.value.category && p.id !== product.value.id)
  return [...same, ...others].slice(0, 4)
})
</script>

<template>
  <div>
    <PageBanner :title="product ? pick(product.name) : t('pages.productDetail.title')" banner="cp_bj1.jpg" />

    <section v-if="product" class="section">
      <div class="container detail-grid">
        <div class="detail-media">
          <img :src="img(product.image)" :alt="pick(product.name)" />
        </div>
        <div class="detail-copy">
          <span class="eyebrow">{{ category ? category.name[locale] : t('nav.products') }}</span>
          <h1>{{ pick(product.name) }}</h1>
          <p class="detail-short">{{ pick(product.short) }}</p>
          <div class="detail-spec">
            <h2>{{ t('pages.productDetail.specs') }}</h2>
            <p>{{ pick(product.spec) }}</p>
          </div>
          <p class="detail-note">{{ t('pages.productDetail.note') }}</p>
          <div class="detail-actions">
            <RouterLink class="btn btn-primary" :to="{ path: '/contact', query: { product: product.id } }">{{ t('pages.productDetail.inquiry') }}</RouterLink>
            <RouterLink class="btn btn-outline" to="/products">{{ t('common.back') }}</RouterLink>
          </div>
        </div>
      </div>
    </section>

    <section v-else class="section">
      <div class="container empty-state">
        <p>{{ t('pages.products.empty') }}</p>
        <RouterLink class="btn btn-primary" to="/products">{{ t('common.back') }}</RouterLink>
      </div>
    </section>

    <section v-if="related.length" class="section section-soft">
      <div class="container">
        <div class="section-head">
          <h2>{{ t('pages.productDetail.related') }}</h2>
        </div>
        <div class="product-grid product-grid-page">
          <RouterLink v-for="p in related" :key="p.id" :to="`/products/${p.id}`" class="product-card">
            <div class="product-thumb">
              <img :src="img(p.image)" :alt="pick(p.name)" loading="lazy" />
            </div>
            <div class="product-meta">
              <h3>{{ pick(p.name) }}</h3>
              <span>{{ t('common.detail') }}</span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
