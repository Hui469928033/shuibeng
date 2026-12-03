<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from '../i18n'
import { img, products, news, honors, factoryImages, company } from '../data'

const { t, pick } = useI18n()

const heroSlides = computed(() => t('hero'))
const banners = ['banner1.jpg', 'hero2.jpg', '20261123163329159.jpg']
const bannerPositions = ['right center', 'center center', 'center 62%']
const heroIndex = ref(0)
let heroTimer = null

function goHero(i) {
  heroIndex.value = (i + banners.length) % banners.length
}
function startHero() {
  stopHero()
  heroTimer = setInterval(() => goHero(heroIndex.value + 1), 6500)
}
function stopHero() {
  if (heroTimer) clearInterval(heroTimer)
  heroTimer = null
}

let touchStartX = 0
function onHeroTouchStart(event) {
  touchStartX = event.changedTouches[0].clientX
}
function onHeroTouchEnd(event) {
  const delta = event.changedTouches[0].clientX - touchStartX
  if (Math.abs(delta) < 45) return
  goHero(heroIndex.value + (delta < 0 ? 1 : -1))
  startHero()
}

const gallery = factoryImages
const galleryIndex = ref(0)
let galleryTimer = null
function goGallery(i) {
  galleryIndex.value = (i + gallery.length) % gallery.length
}
function startGallery() {
  galleryTimer = setInterval(() => goGallery(galleryIndex.value + 1), 4500)
}

const featuredProducts = products.slice(0, 8)
const latestNews = news.slice(0, 4)
const featuredNews = news[1]

const statTargets = [2011, 33350, 1500]
const statValues = ref([0, 0, 0])
const statsStarted = ref(false)
const statsEl = ref(null)
let statsObserver = null

function animateStats() {
  if (statsStarted.value) return
  statsStarted.value = true
  const duration = 1600
  const start = performance.now()
  const step = (now) => {
    const p = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - p, 3)
    statValues.value = statTargets.map((v) => Math.round(v * eased))
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

onMounted(() => {
  startHero()
  startGallery()
  if ('IntersectionObserver' in window && statsEl.value) {
    statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) animateStats()
    }, { threshold: 0.3 })
    statsObserver.observe(statsEl.value)
  } else {
    animateStats()
  }
})

onUnmounted(() => {
  stopHero()
  if (galleryTimer) clearInterval(galleryTimer)
  if (statsObserver) statsObserver.disconnect()
})
</script>

<template>
  <div class="home">
    <section class="hero" @mouseenter="stopHero" @mouseleave="startHero" @touchstart.passive="onHeroTouchStart" @touchend.passive="onHeroTouchEnd">
      <div
        v-for="(banner, i) in banners"
        :key="banner"
        class="hero-slide"
        :class="{ active: heroIndex === i }"
        :style="{ backgroundImage: `url(${img(banner)})`, backgroundPosition: bannerPositions[i] }"
      ></div>
      <div class="hero-shade"></div>
      <div class="container hero-content">
        <div :key="heroIndex" class="hero-copy">
          <p class="hero-badge">{{ heroSlides[heroIndex].badge }}</p>
          <h1>{{ heroSlides[heroIndex].title }}</h1>
          <p class="hero-sub">{{ heroSlides[heroIndex].subtitle }}</p>
          <ul class="hero-features">
            <li v-for="f in heroSlides[heroIndex].features" :key="f">
              <span class="feature-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Zm-1 14-3.5-3.5 1.4-1.4L11 13.2l4.6-4.6 1.4 1.4L11 16Z"/></svg>
              </span>
              {{ f }}
            </li>
          </ul>
          <div class="hero-actions">
            <RouterLink class="btn btn-primary" to="/products">{{ t('common.more') }}</RouterLink>
            <RouterLink class="btn btn-ghost" to="/contact">{{ t('common.callNow') }}</RouterLink>
          </div>
        </div>
      </div>
      <button class="hero-arrow prev" type="button" aria-label="Previous" @click="goHero(heroIndex - 1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7 1.4-1.4L10.8 12l5.6-5.6z"/></svg>
      </button>
      <button class="hero-arrow next" type="button" aria-label="Next" @click="goHero(heroIndex + 1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7-1.4-1.4L13.2 12 7.6 6.4z"/></svg>
      </button>
      <div class="hero-dots">
        <button
          v-for="(banner, i) in banners"
          :key="banner"
          type="button"
          :class="{ active: heroIndex === i }"
          :aria-label="`Slide ${i + 1}`"
          @click="goHero(i)"
        ></button>
      </div>
    </section>

    <section class="section about-section">
      <div class="container">
        <div class="section-head">
          <h2>{{ t('home.aboutTitle') }}</h2>
          <p>{{ t('home.aboutSub') }}</p>
        </div>
        <div class="about-grid">
          <div class="about-copy">
            <h3>{{ t('home.aboutHeading') }}</h3>
            <p class="about-text">{{ t('home.aboutText') }}</p>
            <div ref="statsEl" class="stats">
              <div v-for="(n, i) in statTargets" :key="n" class="stat">
                <strong>{{ statValues[i] }}</strong>
                <span>{{ t(`home.stat${i + 1}`) }}</span>
              </div>
            </div>
            <RouterLink class="btn btn-primary about-btn" to="/about">{{ t('common.morePlus') }}</RouterLink>
          </div>
          <div class="about-gallery">
            <div class="gallery-frame">
              <div
                v-for="(image, i) in gallery"
                :key="image"
                class="gallery-slide"
                :class="{ active: galleryIndex === i }"
                :style="{ backgroundImage: `url(${img(image)})` }"
              ></div>
              <span class="gallery-tag">{{ t('home.gallery') }}</span>
              <button class="gallery-arrow prev" type="button" aria-label="Previous" @click="goGallery(galleryIndex - 1)">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7 1.4-1.4L10.8 12l5.6-5.6z"/></svg>
              </button>
              <button class="gallery-arrow next" type="button" aria-label="Next" @click="goGallery(galleryIndex + 1)">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7-1.4-1.4L13.2 12 7.6 6.4z"/></svg>
              </button>
            </div>
            <div class="gallery-dots">
              <button
                v-for="(image, i) in gallery"
                :key="image"
                type="button"
                :class="{ active: galleryIndex === i }"
                :aria-label="`Gallery ${i + 1}`"
                @click="goGallery(i)"
              ></button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section products-section">
      <div class="container">
        <div class="section-head light">
          <h2>{{ t('home.productsTitle') }}</h2>
          <p>{{ t('home.productsSub') }}</p>
        </div>
      </div>
      <div class="container products-panel">
        <div class="product-grid">
          <RouterLink v-for="p in featuredProducts" :key="p.id" :to="`/products/${p.id}`" class="product-card">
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
      <div class="section-action">
        <RouterLink class="btn btn-primary" to="/products">{{ t('common.morePlus') }}</RouterLink>
      </div>
    </section>

    <section class="cta-section" :style="{ backgroundImage: `url(${img('ggw_bj.jpg')})` }">
      <div class="cta-mask"></div>
      <div class="container cta-inner">
        <div class="cta-copy">
          <h2>{{ t('home.ctaTitle') }}</h2>
          <p>{{ t('home.ctaSub') }}</p>
        </div>
        <div class="cta-phone">
          <span>{{ t('home.ctaLabel') }}</span>
          <a :href="`tel:${company.phoneLink}`">{{ company.phone }}</a>
          <small>{{ company.mobile }}</small>
        </div>
      </div>
    </section>

    <section class="section news-section">
      <div class="container">
        <div class="section-head">
          <h2>{{ t('home.newsTitle') }}</h2>
          <p>{{ t('home.newsSub') }}</p>
        </div>
        <div class="news-layout">
          <article class="news-feature">
            <RouterLink :to="`/news/${featuredNews.id}`" class="news-feature-image">
              <img :src="img('xw.jpg')" :alt="pick(featuredNews.title)" loading="lazy" />
            </RouterLink>
            <div class="news-feature-body">
              <span class="news-date">{{ featuredNews.date }}</span>
              <h3><RouterLink :to="`/news/${featuredNews.id}`">{{ pick(featuredNews.title) }}</RouterLink></h3>
              <p>{{ pick(featuredNews.excerpt) }}</p>
              <RouterLink class="btn btn-primary btn-sm" :to="`/news/${featuredNews.id}`">{{ t('common.morePlus') }}</RouterLink>
            </div>
          </article>
          <div class="news-list">
            <RouterLink v-for="item in latestNews" :key="item.id" :to="`/news/${item.id}`" class="news-item">
              <div class="news-item-date">
                <strong>{{ item.date.slice(0, 4) }}</strong>
                <span>[{{ item.date.slice(5) }}]</span>
              </div>
              <div class="news-item-copy">
                <h3>{{ pick(item.title) }}</h3>
                <p>{{ pick(item.excerpt) }}</p>
              </div>
            </RouterLink>
          </div>
        </div>
        <div class="section-action">
          <RouterLink class="btn btn-primary" to="/news">{{ t('common.morePlus') }}</RouterLink>
        </div>
      </div>
    </section>

    <section class="contact-honor" :style="{ backgroundImage: `url(${img('jz_bj.jpg')})` }">
      <div class="contact-honor-mask"></div>
      <div class="container contact-honor-grid">
        <div class="ch-card ch-contact">
          <div class="ch-copy">
            <span class="ch-kicker">{{ t('home.contactTitle') }}</span>
            <h3>{{ t('home.contactSub') }}</h3>
            <p>{{ company.phone }}</p>
            <RouterLink class="ch-link" to="/contact">{{ t('common.more') }}</RouterLink>
          </div>
          <img :src="img('sp.jpg')" alt="Contact" loading="lazy" />
        </div>
        <div class="ch-card ch-honor">
          <img :src="img('ry.jpg')" alt="Honors" loading="lazy" />
          <div class="ch-copy">
            <span class="ch-kicker">{{ t('home.honorTitle') }}</span>
            <h3>{{ t('home.honorSub') }}</h3>
            <RouterLink class="ch-link" to="/honors">{{ t('common.more') }}</RouterLink>
          </div>
        </div>
        <div class="ch-cert">
          <div class="ch-cert-grid">
            <RouterLink v-for="h in honors.slice(0, 4)" :key="h.image" to="/honors">
              <img :src="img(h.image)" :alt="pick(h.name)" loading="lazy" />
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <section class="links-section">
      <div class="container links-inner">
        <span class="links-label">
          <img :src="img('link.png')" alt="" />
          {{ t('home.links') }}
        </span>
        <a href="https://www.baidu.com" target="_blank" rel="noopener">{{ t('home.linksList.0') }}</a>
        <a href="http://www.guoxunwangluo.com/" target="_blank" rel="noopener">{{ t('home.linksList.1') }}</a>
      </div>
    </section>
  </div>
</template>
