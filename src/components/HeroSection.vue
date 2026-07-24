<template>
  <section id="home" class="relative min-h-screen flex items-center overflow-hidden">
    <!-- Background Image -->
    <div class="absolute inset-0 z-0">
      <img
        :src="base + 'images/乐高猫.webp'"
        alt="Ledo 大型玻璃钢猫雕塑装置 - 东京涩谷"
        class="w-full h-full object-cover"
        fetchpriority="high"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-ledo-dark/80 via-ledo-dark/40 to-transparent"></div>
      <div class="absolute inset-0 bg-gradient-to-t from-ledo-dark/80 via-transparent to-ledo-dark/30"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
      <div class="max-w-2xl">
        <!-- Brand Name -->
        <h1 class="font-serif italic text-6xl md:text-8xl font-bold text-ledo-gold mb-6 animate-fade-in">
          Ledo
        </h1>

        <!-- Tagline -->
        <p class="text-2xl md:text-4xl font-bold text-white mb-3 leading-tight animate-slide-up">
          {{ t('hero.tagline') }}
        </p>
        <p class="text-lg md:text-2xl text-white/90 mb-4 animate-slide-up" style="animation-delay: 0.1s;">
          {{ t('hero.sub1') }}
        </p>
        <p class="text-lg md:text-2xl font-bold text-ledo-gold mb-10 animate-slide-up" style="animation-delay: 0.2s;">
          {{ t('hero.sub2') }}
        </p>

        <!-- CTA Button -->
        <button
          @click="openContact"
          class="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-ledo-gold font-bold text-lg shadow-xl shadow-ledo-gold/20 transition-all duration-300 hover:bg-ledo-gold hover:text-white hover:-translate-y-1 animate-fade-in cursor-pointer"
          style="animation-delay: 0.4s;"
        >
          {{ t('nav.contact') }}
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Tab Switcher - Bottom Right -->
    <div class="absolute bottom-10 right-10 z-20 flex gap-4">
      <button
        v-for="item in tabs"
        :key="item.id"
        @click="switchTab(item.id)"
        class="px-8 py-3 rounded-full text-base font-bold tracking-wide transition-all duration-300 border-2"
        :class="activeTab === item.id
          ? 'bg-ledo-gold border-ledo-gold text-white shadow-xl shadow-ledo-gold/30'
          : 'bg-white/10 border-white/20 text-white hover:bg-white/20 hover:border-white/40'"
      >
        {{ item.label }}
      </button>
    </div>
  </section>
</template>

<script setup>
import { computed, inject } from 'vue'

const base = import.meta.env.BASE_URL
const activeTab = inject('activeTab')
const switchTab = inject('switchTab')
const openContact = inject('openContact')
const t = inject('t')

const tabs = computed(() => [
  { id: 'home', label: t('nav.home') },
  { id: 'cases', label: t('nav.cases') },
  { id: 'process', label: t('nav.process') },
])
</script>
