<template>
  <section id="about" class="relative min-h-screen flex items-stretch">
    <!-- Left: Gold text panel -->
    <div class="w-full md:w-2/5 bg-ledo-gold flex items-center px-8 md:px-12 lg:px-16 py-20 order-2 md:order-1">
      <div class="max-w-md">
        <h2 class="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
          呢度，在这里投广告
        </h2>
        <p class="text-xl md:text-2xl text-white/90 mb-8 font-medium">
          我们致力于用创意令城市添彩
        </p>
        <div class="space-y-5 text-white/85 text-base md:text-lg leading-relaxed">
          <p>
            一处起点，触达所有户外场景：从数字屏幕到玻璃钢雕塑——我们把媒体创意做成真实的城市地标。
          </p>
          <p>
            Ledo 让您轻松定制高品质户外广告玻璃塑钢装置：吉祥物、立体字、艺术雕塑、商业美陈。我们包办设计、生产、物流，你只需一个想法。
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
        LEGO Ninjago · 香港旺角
      </div>
    </div>
  </section>
</template>

<script setup>
const base = import.meta.env.BASE_URL
</script>
