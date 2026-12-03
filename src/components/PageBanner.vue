<script setup>
import { useI18n } from '../i18n'
import { img } from '../data'

defineProps({
  title: { type: String, required: true },
  banner: { type: String, default: 'nyban1.jpg' }
})

const { t } = useI18n()
</script>

<template>
  <section class="page-banner" :style="{ backgroundImage: `url(${img(banner)})` }">
    <div class="page-banner-mask"></div>
    <div class="container page-banner-inner">
      <p class="breadcrumb">
        <RouterLink to="/">{{ t('common.home') }}</RouterLink>
        <span>/</span>
        <span class="current">{{ title }}</span>
      </p>
      <h1>{{ title }}</h1>
    </div>
  </section>
</template>
