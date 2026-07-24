<template>
  <section id="services" class="relative min-h-screen flex items-stretch">
    <!-- Left: Image -->
    <div class="w-full md:w-1/2 relative min-h-[400px] md:min-h-screen order-1">
      <img
        :src="base + 'images/章鱼.webp'"
        alt="Ledo Jellycat 章鱼大型装置 - 城市商业广场"
        class="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-transparent to-ledo-dark/20 md:to-ledo-gold/10"></div>
    </div>

    <!-- Right: Gold service panel -->
    <div class="w-full md:w-1/2 bg-ledo-gold flex items-center px-8 md:px-12 lg:px-16 py-20 order-2">
      <div class="w-full max-w-lg">
        <h2 class="text-3xl md:text-5xl font-bold text-white mb-10">
          {{ t('services.heading') }}
        </h2>

        <div class="space-y-8">
          <div
            v-for="(service, i) in t('services.items')"
            :key="i"
            class="border-l-4 border-white/60 pl-5"
          >
            <h3 class="text-xl md:text-2xl font-bold text-white mb-2 flex items-center gap-3">
              <span class="font-serif italic text-white/50 text-3xl">{{ String(i + 1).padStart(2, '0') }}</span>
              {{ service.title }}
            </h3>
            <p class="text-white/80 leading-relaxed text-sm md:text-base">
              {{ service.desc }}
            </p>
          </div>
        </div>

        <div class="mt-10 pt-6 border-t border-white/20">
          <p class="text-white/70 text-sm italic">
            {{ t('services.footer') }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { inject } from 'vue'

const base = import.meta.env.BASE_URL
const t = inject('t')
</script>
