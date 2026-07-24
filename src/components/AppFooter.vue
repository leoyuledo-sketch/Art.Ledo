<template>
  <footer class="bg-ledo-darker border-t border-white/10">
    <div class="max-w-7xl mx-auto px-6 py-12">
      <div class="grid md:grid-cols-3 gap-8 mb-8">
        <!-- Brand -->
        <div>
          <h3 class="font-serif italic text-3xl font-bold text-ledo-gold mb-3">
            Ledo
          </h3>
          <p class="text-white/60 text-sm leading-relaxed max-w-xs">
            {{ t('footer.tagline') }}
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-white font-bold text-sm mb-4 uppercase tracking-wider">{{ t('footer.quickLinks') }}</h4>
          <ul class="space-y-2">
            <li v-for="link in links" :key="link.id">
              <button
                @click="switchTab(link.id)"
                class="text-white/60 hover:text-ledo-gold transition-colors text-sm bg-transparent border-0 cursor-pointer"
              >
                {{ link.label }}
              </button>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h4 class="text-white font-bold text-sm mb-4 uppercase tracking-wider">{{ t('footer.contact') }}</h4>
          <ul class="space-y-2 text-white/60 text-sm">
            <li>
              <a :href="'mailto:' + contactEmail" class="hover:text-ledo-gold transition-colors flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {{ contactEmail }}
              </a>
            </li>
            <li>
              <a href="https://www.ledoads.com/" target="_blank" rel="noopener" class="text-white/50 hover:text-ledo-gold transition-colors">
                ledoads.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Divider -->
      <div class="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-white/40 text-xs">
          {{ t('footer.copyright') }}
        </p>
        <p class="text-white/30 text-xs font-serif italic">
          {{ t('footer.built') }}
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { inject, computed } from 'vue'

const switchTab = inject('switchTab')
const t = inject('t')

const contactEmail = 'carlng@ledoads.com'

const links = computed(() => [
  { id: 'home', label: t('nav.home') },
  { id: 'cases', label: t('nav.cases') },
  { id: 'process', label: t('nav.process') },
])
</script>
