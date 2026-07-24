<template>
  <section id="about" class="relative min-h-screen flex items-stretch">
    <!-- Left: Gold text panel -->
    <div class="w-full md:w-2/5 bg-ledo-gold flex items-center px-8 md:px-12 lg:px-16 py-20 order-2 md:order-1">
      <div class="max-w-md">
        <h2 class="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
          {{ t('serviceIntro.heading') }}
        </h2>
        <p class="text-xl md:text-2xl text-white/90 mb-8 font-medium">
          {{ t('serviceIntro.subheading') }}
        </p>
        <div class="space-y-5 text-white/85 text-base md:text-lg leading-relaxed">
          <p>
            {{ t('serviceIntro.p1') }}
          </p>
          <p>
            {{ t('serviceIntro.p2') }}
          </p>
        </div>
      </div>
    </div>

    <!-- Right: Image -->
    <div class="w-full md:w-3/5 relative order-1 md:order-2 min-h-[400px] md:min-h-screen">
      <img
        :src="base + 'images/乐高.webp'"
        alt="Ledo 乐高忍者大型装置 - 香港旺角"
        class="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-ledo-dark/30 to-transparent"></div>
      <!-- Caption -->
      <div class="absolute bottom-6 right-6 bg-ledo-dark/70 backdrop-blur-sm rounded-lg px-4 py-2 text-white/80 text-sm">
        {{ t('serviceIntro.caption') }}
      </div>
    </div>
  </section>
</template>

<script setup>
import { inject } from 'vue'

const base = import.meta.env.BASE_URL
const t = inject('t')
</script>
