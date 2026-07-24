<template>
  <div id="ledo-app" class="min-h-screen bg-ledo-dark">
    <HeaderNav />

    <!-- Contact Form Page -->
    <Transition name="contact">
      <template v-if="showContact">
        <ContactForm @close="closeContact" />
      </template>
    </Transition>

    <!-- Main Content -->
    <template v-if="!showContact">
      <HeroSection />

      <main>
        <Transition name="tab" mode="out-in">
          <KeepAlive>
            <component :is="tabComponent" :key="activeTab" />
          </KeepAlive>
        </Transition>
      </main>

      <AppFooter />
    </template>
  </div>
</template>

<script setup>
import { ref, computed, provide, readonly } from 'vue'
import { useI18n } from './i18n/index.js'
import HeaderNav from './components/HeaderNav.vue'
import HeroSection from './components/HeroSection.vue'
import HomeTab from './components/HomeTab.vue'
import CaseShowcase from './components/CaseShowcase.vue'
import CustomProcess from './components/CustomProcess.vue'
import ContactForm from './components/ContactForm.vue'
import AppFooter from './components/AppFooter.vue'

const { t, locale, setLocale, locales } = useI18n()

const activeTab = ref('home')
const showContact = ref(false)

const tabComponent = computed(() => {
  switch (activeTab.value) {
    case 'home': return HomeTab
    case 'cases': return CaseShowcase
    case 'process': return CustomProcess
    default: return HomeTab
  }
})

const switchTab = (tab) => {
  activeTab.value = tab
  showContact.value = false
}

const openContact = () => {
  showContact.value = true
}

const closeContact = () => {
  showContact.value = false
}

provide('activeTab', readonly(activeTab))
provide('switchTab', switchTab)
provide('showContact', readonly(showContact))
provide('openContact', openContact)
provide('closeContact', closeContact)
provide('t', t)
provide('locale', locale)
provide('setLocale', setLocale)
provide('locales', locales)
</script>

<style>
/* Tab transition */
.tab-enter-active {
  transition: opacity 0.25s ease-out, transform 0.25s ease-out;
}
.tab-leave-active {
  transition: opacity 0.15s ease-in, transform 0.15s ease-in;
}
.tab-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.tab-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

/* Contact page transition */
.contact-enter-active {
  transition: opacity 0.3s ease-out;
}
.contact-leave-active {
  transition: opacity 0.2s ease-in;
}
.contact-enter-from,
.contact-leave-to {
  opacity: 0;
}
</style>