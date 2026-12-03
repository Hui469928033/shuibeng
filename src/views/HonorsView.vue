<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from '../i18n'
import { img, honors } from '../data'
import PageBanner from '../components/PageBanner.vue'

const { t, pick } = useI18n()
const lightbox = ref(-1)

function open(i) {
  lightbox.value = i
}
function close() {
  lightbox.value = -1
}
function step(delta) {
  if (lightbox.value < 0) return
  lightbox.value = (lightbox.value + delta + honors.length) % honors.length
}
function onKey(e) {
  if (lightbox.value < 0) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowLeft') step(-1)
  if (e.key === 'ArrowRight') step(1)
}
onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
watch(lightbox, (value) => {
  document.body.style.overflow = value >= 0 ? 'hidden' : ''
})
</script>

<template>
  <div>
    <PageBanner :title="t('pages.honors.title')" banner="nyban2.jpg" />
    <section class="section">
      <div class="container">
        <p class="page-intro">{{ t('pages.honors.intro') }}</p>
        <div class="honor-grid">
          <button v-for="(h, i) in honors" :key="h.image" type="button" class="honor-card" @click="open(i)">
            <div class="honor-image">
              <img :src="img(h.image)" :alt="pick(h.name)" loading="lazy" />
              <span class="honor-zoom">+</span>
            </div>
            <h3>{{ pick(h.name) }}</h3>
            <span class="honor-link">{{ t('pages.honors.view') }}</span>
          </button>
        </div>
      </div>
    </section>

    <transition name="fade">
      <div v-if="lightbox >= 0" class="lightbox" @click.self="close">
        <button class="lightbox-close" type="button" :aria-label="t('common.close')" @click="close">×</button>
        <button class="lightbox-arrow prev" type="button" aria-label="Previous" @click.stop="step(-1)">‹</button>
        <figure class="lightbox-figure">
          <img :src="img(honors[lightbox].image)" :alt="pick(honors[lightbox].name)" />
          <figcaption>{{ pick(honors[lightbox].name) }}</figcaption>
        </figure>
        <button class="lightbox-arrow next" type="button" aria-label="Next" @click.stop="step(1)">›</button>
      </div>
    </transition>
  </div>
</template>
