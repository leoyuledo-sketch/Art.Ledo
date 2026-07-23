<template>
  <section id="process" class="relative min-h-screen flex items-center overflow-hidden">
    <!-- Background -->
    <div class="absolute inset-0 z-0">
      <div class="absolute inset-0 bg-gradient-to-br from-ledo-dark via-ledo-dark-purple to-ledo-darker"></div>
      <img
        :src="base + 'images/工厂.webp'"
        alt=""
        class="w-full h-full object-cover opacity-20"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-ledo-dark/50"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
      <!-- Header -->
      <div class="mb-14">
        <span class="section-label mb-4 inline-block">定制流程</span>
        <h2 class="text-4xl md:text-6xl font-bold text-white mt-4 mb-4 leading-tight">
          Ledo 把复杂的定制流程<br>变成丝滑的协作体验
        </h2>
        <p class="text-white/70 text-lg max-w-2xl">
          您不必懂 FRP 工艺、不必找工厂、不必操心物流——我们全程替你跑完。
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-12 items-center">
        <!-- Left: Customer Service Image -->
        <div class="relative">
          <div class="rounded-2xl overflow-hidden shadow-2xl">
            <img
              :src="base + 'images/客服.webp'"
              alt="Ledo 专业客服团队"
              class="w-full h-80 md:h-96 object-cover"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-ledo-dark/40 to-transparent"></div>
          </div>
          <!-- Floating badge -->
          <div class="absolute -bottom-4 -right-4 bg-ledo-gold rounded-xl px-5 py-3 shadow-xl">
            <p class="text-white text-sm font-bold">专业团队</p>
            <p class="text-white/80 text-xs">7×24 响应</p>
          </div>
        </div>

        <!-- Right: Process Steps -->
        <div class="space-y-4">
          <div
            v-for="(step, i) in steps"
            :key="i"
            class="bg-ledo-gold rounded-xl p-5 md:p-6 flex items-start gap-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-ledo-gold/20"
          >
            <div class="flex-shrink-0 w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <span class="font-serif italic text-2xl font-bold text-white">{{ i + 1 }}</span>
            </div>
            <div class="flex-1">
              <h3 class="text-xl font-bold text-white mb-1">{{ step.title }}</h3>
              <p class="text-white/80 text-sm leading-relaxed">{{ step.desc }}</p>
            </div>
          </div>

          <!-- Bottom description -->
          <div class="pt-4">
            <p class="text-white/60 text-sm leading-relaxed">
              我们将与您讨论定制需求、图纸、大概报价与交付时间线；富有经验的专业设计师团队，有审美，高效率，懂要求，为您私人定制。
            </p>
          </div>

          <!-- CTA -->
          <button @click="openContact" class="btn-gold w-full md:w-auto">
            开始您的定制项目
            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { inject } from 'vue'

const base = import.meta.env.BASE_URL
const openContact = inject('openContact')

const steps = [
  {
    title: '沟通需求',
    desc: '了解您的品牌调性、场地条件与预算范围，梳理核心诉求。',
  },
  {
    title: '设计美工',
    desc: '专业设计师团队出图，多轮调整至满意，确认材质与工艺细节。',
  },
  {
    title: '制作样品',
    desc: '工厂打样，品控确认，确保成品质感与设计稿一致。',
  },
  {
    title: '交付成品',
    desc: '物流配送至指定地点，可选现场安装指导，客户验收交付。',
  },
]
</script>
