<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '../i18n'
import { img, news } from '../data'
import PageBanner from '../components/PageBanner.vue'

const { t, pick } = useI18n()
const route = useRoute()

const index = computed(() => news.findIndex((n) => String(n.id) === String(route.params.id)))
const article = computed(() => (index.value >= 0 ? news[index.value] : null))
const prev = computed(() => (index.value > 0 ? news[index.value - 1] : null))
const next = computed(() => (index.value >= 0 && index.value < news.length - 1 ? news[index.value + 1] : null))
</script>

<template>
  <div>
    <PageBanner :title="t('pages.news.title')" banner="nyban3.jpg" />
    <section class="section">
      <div class="container article-wrap">
        <template v-if="article">
          <RouterLink class="article-back" to="/news">← {{ t('pages.newsDetail.backList') }}</RouterLink>
          <header class="article-head">
            <h1>{{ pick(article.title) }}</h1>
            <div class="article-meta">
              <span>{{ article.date }}</span>
              <span>{{ t('pages.newsDetail.source') }}: {{ t('siteName') }}</span>
              <span>{{ t('pages.newsDetail.views') }}: 450</span>
            </div>
          </header>
          <img class="article-cover" :src="img(article.image)" :alt="pick(article.title)" />
          <div class="article-content">
            <p v-for="(p, i) in pick(article.content)" :key="i">{{ p }}</p>
          </div>
          <div class="article-nav">
            <RouterLink v-if="prev" :to="`/news/${prev.id}`" class="article-nav-link">
              <span>{{ t('common.prev') }}</span>
              <strong>{{ pick(prev.title) }}</strong>
            </RouterLink>
            <RouterLink v-if="next" :to="`/news/${next.id}`" class="article-nav-link right">
              <span>{{ t('common.next') }}</span>
              <strong>{{ pick(next.title) }}</strong>
            </RouterLink>
          </div>
        </template>
        <div v-else class="empty-state">
          <p>{{ t('pages.news.empty') }}</p>
          <RouterLink class="btn btn-primary" to="/news">{{ t('pages.newsDetail.backList') }}</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
