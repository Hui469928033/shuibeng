<script setup>
import { computed } from 'vue'
import { useI18n } from '../i18n'
import { img, company } from '../data'
import PageBanner from '../components/PageBanner.vue'

const { t } = useI18n()
const why = computed(() => t('pages.jobs.why'))
</script>

<template>
  <div>
    <PageBanner :title="t('pages.jobs.title')" banner="nyban3.jpg" />
    <section class="section">
      <div class="container">
        <p class="page-intro">{{ t('pages.jobs.intro') }}</p>
        <div class="jobs-empty">
          <span class="jobs-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3V6a2 2 0 0 1 2-2Zm0 3h6V6H9v1Z"/></svg>
          </span>
          <h2>{{ t('pages.jobs.empty') }}</h2>
          <p>{{ t('pages.jobs.contactText') }}</p>
          <a class="btn btn-primary" :href="`tel:${company.phoneLink}`">{{ company.phone }}</a>
        </div>
      </div>
    </section>

    <section class="section section-soft">
      <div class="container">
        <div class="section-head">
          <h2>{{ t('pages.jobs.whyTitle') }}</h2>
        </div>
        <div class="value-grid">
          <article v-for="(v, i) in why" :key="v.title" class="value-card">
            <span class="value-num">0{{ i + 1 }}</span>
            <h3>{{ v.title }}</h3>
            <p>{{ v.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="jobs-contact">
          <img :src="img('20261123163314237.jpg')" alt="Factory" loading="lazy" />
          <div>
            <h2>{{ t('pages.jobs.contactTitle') }}</h2>
            <p>{{ t('pages.jobs.contactText') }}</p>
            <p class="jobs-contact-line">{{ t('footer.contact') }}</p>
            <RouterLink class="btn btn-primary" to="/contact">{{ t('nav.contact') }}</RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
