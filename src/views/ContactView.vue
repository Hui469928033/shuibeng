<script setup>
import { reactive, ref } from 'vue'
import { useI18n } from '../i18n'
import { img, company } from '../data'
import PageBanner from '../components/PageBanner.vue'

const { t, locale } = useI18n()

const form = reactive({ name: '', phone: '', message: '' })
const submitted = ref(false)

function submit() {
  submitted.value = true
  form.name = ''
  form.phone = ''
  form.message = ''
}

const contactCards = [
  { key: 'address', value: () => company.address[locale.value], icon: 'pin' },
  { key: 'phone', value: () => company.phone, icon: 'phone' },
  { key: 'mobile', value: () => company.mobile, icon: 'mobile' },
  { key: 'fax', value: () => company.fax, icon: 'fax' }
]
</script>

<template>
  <div>
    <PageBanner :title="t('pages.contact.title')" banner="nyban1.jpg" />
    <section class="section">
      <div class="container">
        <p class="page-intro">{{ t('pages.contact.intro') }}</p>
        <div class="contact-cards">
          <div v-for="card in contactCards" :key="card.key" class="contact-card">
            <span class="contact-icon">
              <svg v-if="card.icon === 'pin'" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"/></svg>
              <svg v-else-if="card.icon === 'phone'" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1l-2.3 2.2Z"/></svg>
              <svg v-else-if="card.icon === 'mobile'" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm5 18a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Z"/></svg>
              <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h12v4H6V2Zm0 6h12v14H6V8Zm3 3v2h6v-2H9Z"/></svg>
            </span>
            <span class="contact-label">{{ t(`pages.contact.${card.key}`) }}</span>
            <strong>{{ card.value() }}</strong>
          </div>
        </div>

        <div class="contact-main">
          <div class="contact-form-card">
            <h2>{{ t('pages.contact.formTitle') }}</h2>
            <form @submit.prevent="submit">
              <label>
                <span>{{ t('pages.contact.formName') }}</span>
                <input id="contact-name" v-model="form.name" name="name" type="text" autocomplete="name" required />
              </label>
              <label>
                <span>{{ t('pages.contact.formPhone') }}</span>
                <input id="contact-phone" v-model="form.phone" name="phone" type="tel" autocomplete="tel" required />
              </label>
              <label class="full">
                <span>{{ t('pages.contact.formMessage') }}</span>
                <textarea id="contact-message" v-model="form.message" name="message" rows="5" required></textarea>
              </label>
              <button class="btn btn-primary" type="submit">{{ t('pages.contact.formSubmit') }}</button>
              <p v-if="submitted" class="form-success">{{ t('pages.contact.submitted') }}</p>
              <p class="form-note">{{ t('pages.contact.formNote') }}</p>
            </form>
          </div>

          <div class="contact-map-card">
            <h2>{{ t('pages.contact.mapTitle') }}</h2>
            <div class="map-frame">
              <iframe
                title="Tianxing Pumps location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=114.811195%2C36.913226%2C114.831195%2C36.933226&layer=mapnik&marker=36.923226%2C114.821195"
                loading="lazy"
              ></iframe>
              <div class="map-badge">
                <span>{{ t('pages.contact.address') }}</span>
                <p>{{ company.address[locale] }}</p>
                <a :href="company.mapUrl" target="_blank" rel="noopener">{{ t('pages.contact.mapHint') }} →</a>
              </div>
            </div>
            <ul class="contact-facts">
              <li><span>{{ t('pages.contact.contactPerson') }}</span>{{ company.contactName[locale] }}</li>
              <li><span>{{ t('pages.contact.postcode') }}</span>{{ company.postcode }}</li>
              <li><span>{{ t('pages.contact.fax') }}</span>{{ company.fax }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
