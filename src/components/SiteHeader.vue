<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n, languages } from '../i18n'
import { img, categories, company } from '../data'

const { t, setLocale, locale } = useI18n()
const route = useRoute()
const menuOpen = ref(false)
const productsOpen = ref(false)
const scrolled = ref(false)

const navItems = computed(() => [
  { name: 'home', path: '/', label: t('nav.home') },
  { name: 'about', path: '/about', label: t('nav.about') },
  { name: 'products', path: '/products', label: t('nav.products'), children: categories.filter((c) => c.id !== 'all') },
  { name: 'honors', path: '/honors', label: t('nav.honors') },
  { name: 'news', path: '/news', label: t('nav.news') },
  { name: 'jobs', path: '/jobs', label: t('nav.jobs') },
  { name: 'contact', path: '/contact', label: t('nav.contact') }
])

function isActive(item) {
  if (item.path === '/') return route.path === '/'
  return route.path.startsWith(item.path)
}

function switchLang(code) {
  setLocale(code)
}

function onScroll() {
  scrolled.value = window.scrollY > 10
}

watch(() => route.fullPath, () => {
  menuOpen.value = false
  productsOpen.value = false
})

watch(menuOpen, (open) => {
  if (!open) productsOpen.value = false
})

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="site-header" :class="{ scrolled }">
    <div class="topbar">
      <div class="container topbar-inner">
        <p class="topbar-welcome">{{ t('top.welcome') }}</p>
        <div class="topbar-right">
          <a class="topbar-phone" :href="`tel:${company.phoneLink}`">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1l-2.3 2.2Z"/></svg>
            <span>{{ t('top.hotline') }}{{ company.phone }}</span>
          </a>
          <div class="lang-switch" role="group" :aria-label="t('top.langLabel')">
            <svg class="globe" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-2.5a15.7 15.7 0 0 0-1.3-3.6A8 8 0 0 1 18.9 8ZM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4ZM4.3 14a8 8 0 0 1 0-4h2.8a16.5 16.5 0 0 0 0 4H4.3Zm.8 2h2.5c.3 1.3.8 2.5 1.3 3.6A8 8 0 0 1 5.1 16Zm2.5-8H5.1a8 8 0 0 1 3.8-3.6A15.7 15.7 0 0 0 7.6 8ZM12 20c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4Zm2.2-6H9.8a14.7 14.7 0 0 1 0-4h4.4a14.7 14.7 0 0 1 0 4Zm.9 5.6c.5-1.1 1-2.3 1.3-3.6h2.5a8 8 0 0 1-3.8 3.6Zm1.7-5.6a16.5 16.5 0 0 0 0-4h2.8a8 8 0 0 1 0 4h-2.8Z"/></svg>
            <button
              v-for="lang in languages"
              :key="lang.code"
              type="button"
              class="lang-btn"
              :class="{ active: locale === lang.code }"
              @click="switchLang(lang.code)"
            >{{ lang.label }}</button>
          </div>
        </div>
      </div>
    </div>

    <div class="header-main">
      <div class="container header-inner">
        <RouterLink to="/" class="logo" aria-label="Tianxing Pumps">
          <img :src="img('logo.png')" alt="邯郸市田星水泵有限公司" />
        </RouterLink>
        <nav class="desktop-nav" aria-label="Main navigation">
          <ul>
            <li v-for="item in navItems" :key="item.name" :class="{ 'has-children': item.children }">
              <RouterLink :to="item.path" class="nav-link" :class="{ active: isActive(item) }">{{ item.label }}</RouterLink>
              <ul v-if="item.children" class="dropdown">
                <li v-for="child in item.children" :key="child.id">
                  <RouterLink :to="`/products?cat=${child.id}`">{{ child.name[locale] }}</RouterLink>
                </li>
              </ul>
            </li>
          </ul>
        </nav>
        <button class="menu-toggle" type="button" :aria-expanded="menuOpen" aria-label="Menu" @click="menuOpen = !menuOpen">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>

    <transition name="drawer">
      <div v-if="menuOpen" class="mobile-drawer">
        <div class="drawer-head">
          <img :src="img('logo.png')" alt="Tianxing Pumps" />
          <button type="button" class="drawer-close" aria-label="Close" @click="menuOpen = false">×</button>
        </div>
        <nav class="drawer-nav">
          <template v-for="item in navItems" :key="item.name">
            <div v-if="item.children" class="drawer-group">
              <div class="drawer-parent">
                <RouterLink :to="item.path" class="drawer-link" :class="{ active: isActive(item) }">{{ item.label }}</RouterLink>
                <button
                  type="button"
                  class="drawer-expand"
                  :class="{ open: productsOpen }"
                  :aria-expanded="productsOpen"
                  aria-label="Toggle product categories"
                  @click="productsOpen = !productsOpen"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z"/></svg>
                </button>
              </div>
              <div v-show="productsOpen" class="drawer-sub">
                <RouterLink v-for="child in item.children" :key="child.id" :to="`/products?cat=${child.id}`">{{ child.name[locale] }}</RouterLink>
              </div>
            </div>
            <RouterLink v-else :to="item.path" class="drawer-link" :class="{ active: isActive(item) }">{{ item.label }}</RouterLink>
          </template>
        </nav>
        <div class="drawer-foot">
          <div class="drawer-langs">
            <button v-for="lang in languages" :key="lang.code" type="button" :class="{ active: locale === lang.code }" @click="switchLang(lang.code)">{{ lang.label }}</button>
          </div>
          <a class="drawer-phone" :href="`tel:${company.phoneLink}`">{{ t('top.hotline') }}{{ company.phone }}</a>
        </div>
      </div>
    </transition>
    <transition name="fade">
      <div v-if="menuOpen" class="drawer-mask" @click="menuOpen = false"></div>
    </transition>
  </header>
</template>
