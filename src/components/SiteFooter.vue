<script setup>
import { img } from '../data';
import { useI18n } from '../i18n';

const { t } = useI18n()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-main">
      <div class="footer-brand">
        <img class="footer-logo" :src="img('end_logo.png')" alt="Tianxing Pumps" />
        <p>{{ t('siteName') }}</p>
      </div>
      <div class="footer-info">
        <div class="footer-contact">
          <h3>{{ t('nav.contact') }}</h3>
          <p>{{ t('footer.contact') }}</p>
          <p>{{ t('footer.address') }}</p>
        </div>
        <div class="footer-qr">
          <img :src="img('ewm.png')" alt="QR code" />
          <span>WeChat</span>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container footer-bottom-inner">
        <p>{{ t('footer.copyright') }} <a href="https://beian.miit.gov.cn" target="_blank" rel="noopener">{{ t('footer.icp') }}</a></p>
        <p>{{ t('footer.tech') }}<a href="#" @click.prevent>{{ t('footer.techName') }}</a></p>
      </div>
    </div>
  </footer>
</template>
