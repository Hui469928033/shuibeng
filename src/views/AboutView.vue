<script setup>
import { computed } from 'vue'
import { useI18n } from '../i18n'
import { img } from '../data'
import PageBanner from '../components/PageBanner.vue'

const { t } = useI18n()
const values = computed(() => t('pages.about.values'))
</script>

<template>
  <div>
    <PageBanner :title="t('pages.about.title')" banner="nyban1.jpg" />
    <section class="section">
      <div class="container about-page-grid">
        <div class="about-page-copy">
          <span class="eyebrow">{{ t('nav.about') }}</span>
          <h2>{{ t('pages.about.introTitle') }}</h2>
          <p>{{ t('pages.about.p1') }}</p>
          <p>{{ t('pages.about.p2') }}</p>
          <p>{{ t('pages.about.p3') }}</p>
          <p>{{ t('pages.about.p4') }}</p>
        </div>
        <div class="about-page-media">
          <img :src="img('20261123163329159.jpg')" alt="Factory" loading="lazy" />
          <div class="about-media-badge">
            <strong>2011</strong>
            <span>EST.</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-soft">
      <div class="container">
        <div class="section-head">
          <h2>{{ t('siteNameShort') }}</h2>
        </div>
        <div class="value-grid">
          <article v-for="(v, i) in values" :key="v.title" class="value-card">
            <span class="value-num">0{{ i + 1 }}</span>
            <h3>{{ v.title }}</h3>
            <p>{{ v.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="cta-section" :style="{ backgroundImage: `url(${img('ggw_bj.jpg')})` }">
      <div class="cta-mask"></div>
      <div class="container cta-inner">
        <div class="cta-copy">
          <h2>{{ t('home.ctaTitle') }}</h2>
          <p>{{ t('home.ctaSub') }}</p>
        </div>
        <RouterLink class="btn btn-light" to="/products">{{ t('common.morePlus') }}</RouterLink>
      </div>
    </section>
  </div>
</template>
