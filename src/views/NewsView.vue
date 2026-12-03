<script setup>
import { useI18n } from '../i18n'
import { img, news } from '../data'
import PageBanner from '../components/PageBanner.vue'

const { t, pick } = useI18n()
</script>

<template>
  <div>
    <PageBanner :title="t('pages.news.title')" banner="nyban3.jpg" />
    <section class="section">
      <div class="container">
        <p class="page-intro">{{ t('pages.news.intro') }}</p>
        <div class="news-page-list">
          <RouterLink v-for="item in news" :key="item.id" :to="`/news/${item.id}`" class="news-page-item">
            <div class="news-page-image">
              <img :src="img(item.image)" :alt="pick(item.title)" loading="lazy" />
            </div>
            <div class="news-page-copy">
              <span class="news-page-date">{{ item.date }}</span>
              <h2>{{ pick(item.title) }}</h2>
              <p>{{ pick(item.excerpt) }}</p>
            </div>
            <span class="news-page-more">{{ t('pages.news.read') }}</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
