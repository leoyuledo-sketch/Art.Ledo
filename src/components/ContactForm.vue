<template>
  <section id="contact" class="relative min-h-screen flex items-center overflow-hidden">
    <!-- Background -->
    <div class="absolute inset-0 z-0">
      <img
        :src="base + 'images/工厂.webp'"
        alt="Ledo 制作工坊"
        class="w-full h-full object-cover"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-ledo-dark/75"></div>
    </div>

    <!-- Close Button -->
    <button
      @click="$emit('close')"
      class="absolute top-20 right-6 z-[60] w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-ledo-gold transition-all"
      :aria-label="t('contact.close')"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>

    <!-- Content -->
    <div class="relative z-10 max-w-3xl mx-auto px-6 py-20 w-full text-center">
      <!-- Headline -->
      <h2 class="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight" v-html="t('contact.heading')">
      </h2>
      <p class="text-lg md:text-xl text-white/80 mb-3" v-html="t('contact.sub1')"></p>
      <p class="text-ledo-gold text-base mb-10">
        {{ t('contact.sub2') }}
      </p>

      <!-- Form Card -->
      <div class="bg-white rounded-2xl shadow-2xl p-8 md:p-10 text-left">
        <form
          @submit="handleSubmit"
        >
          <div class="space-y-5">
            <!-- Name -->
            <div>
              <label class="block text-gray-500 text-sm font-medium mb-1.5">
                {{ t('contact.nameLabel') }} <span class="text-red-400">*</span>
              </label>
              <input
                v-model="form.name"
                type="text"
                name="name"
                required
                :placeholder="t('contact.namePlaceholder')"
                class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-ledo-gold focus:ring-2 focus:ring-ledo-gold/20 outline-none transition-all text-gray-800"
              />
            </div>

            <!-- Email -->
            <div>
              <label class="block text-gray-500 text-sm font-medium mb-1.5">
                {{ t('contact.emailLabel') }} <span class="text-red-400">*</span>
              </label>
              <input
                v-model="form.email"
                type="email"
                name="email"
                required
                :placeholder="t('contact.emailPlaceholder')"
                class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-ledo-gold focus:ring-2 focus:ring-ledo-gold/20 outline-none transition-all text-gray-800"
              />
            </div>

            <!-- Message -->
            <div>
              <label class="block text-gray-500 text-sm font-medium mb-1.5">
                {{ t('contact.messageLabel') }} <span class="text-red-400">*</span>
              </label>
              <textarea
                v-model="form.message"
                name="message"
                required
                rows="5"
                :placeholder="t('contact.messagePlaceholder')"
                class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-ledo-gold focus:ring-2 focus:ring-ledo-gold/20 outline-none transition-all text-gray-800 resize-none"
              ></textarea>
            </div>

            <!-- Submit -->
            <button
              type="submit"
              :disabled="submitting"
              class="w-full py-4 rounded-xl bg-ledo-dark text-white font-bold text-lg transition-all duration-300 hover:bg-ledo-darker hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <span v-if="!submitting" class="flex items-center gap-2">
                {{ t('contact.send') }}
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </span>
              <span v-else class="flex items-center gap-2">
                <svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {{ t('contact.sending') }}
              </span>
            </button>

            <!-- Status Messages -->
            <transition
              enter-active-class="transition duration-300 ease-out"
              enter-from-class="opacity-0 -translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
            >
              <div v-if="submitStatus === 'success'" class="rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-green-700 text-sm text-center">
                <span class="font-bold">{{ t('contact.success') }}</span> {{ t('contact.successMsg') }}
              </div>
            </transition>
            <transition
              enter-active-class="transition duration-300 ease-out"
              enter-from-class="opacity-0 -translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
            >
              <div v-if="submitStatus === 'error'" class="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-red-700 text-sm text-center">
                <span class="font-bold">{{ t('contact.error') }}</span> {{ t('contact.errorMsg') }} <a :href="'mailto:' + contactEmail" class="underline">{{ contactEmail }}</a>
              </div>
            </transition>

            <!-- Privacy Note -->
            <p class="text-gray-400 text-xs text-center">
              {{ t('contact.privacy') }}
            </p>
          </div>
        </form>
      </div>

      <!-- Contact Info -->
      <div class="mt-8 flex flex-wrap justify-center gap-6 text-white/60 text-sm">
        <a :href="'mailto:' + contactEmail" class="flex items-center gap-2 hover:text-ledo-gold transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          {{ contactEmail }}
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, inject } from 'vue'

const base = import.meta.env.BASE_URL
const t = inject('t')

defineEmits(['close'])

// Google Apps Script 网页应用网址 — 部署后替换此处
// 部署步骤请参考 apps-script/Code.gs 文件头部注释
const scriptUrl = 'https://script.google.com/macros/s/AKfycbyrOiOSI-sDCerrfbLmRMnSk6FBST-9siYsuOorBBhUALZ3MKdtMFfFfUztNhNE2OZJ/exec'

const contactEmail = 'carlng@ledoads.com'

const form = ref({
  name: '',
  email: '',
  message: '',
})

const submitting = ref(false)
const submitStatus = ref(null)

const handleSubmit = async (e) => {
  e.preventDefault()
  submitting.value = true
  submitStatus.value = null

  try {
    const params = new URLSearchParams({
      name: form.value.name,
      email: form.value.email,
      message: form.value.message,
    })
    const response = await fetch(`${scriptUrl}?${params.toString()}`)
    const data = await response.json()
    if (data.success) {
      submitStatus.value = 'success'
      form.value = { name: '', email: '', message: '' }
    } else {
      submitStatus.value = 'error'
    }
  } catch (err) {
    submitStatus.value = 'error'
  } finally {
    submitting.value = false
  }
}
</script>
