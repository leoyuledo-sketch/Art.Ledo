<template>
  <section id="cases" class="relative min-h-screen overflow-hidden">
    <!-- Background -->
    <div class="absolute inset-0 z-0">
      <img
        :src="cases[activeIndex].bgImage"
        :alt="cases[activeIndex].title + '背景'"
        class="w-full h-full object-cover transition-all duration-700"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-ledo-dark/70 via-ledo-dark/50 to-ledo-dark/80"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-28">
      <!-- Header -->
      <div class="mb-12">
        <span class="section-label mb-4 inline-block">过往案例</span>
        <h2 class="text-4xl md:text-6xl font-bold text-white mt-4 mb-4 max-w-4xl leading-tight">
          从邮筒到城市中心，<br>我们都能创造亮点
        </h2>
        <button @click="openContact" class="inline-flex items-center gap-2 text-ledo-gold font-medium hover:gap-3 transition-all cursor-pointer bg-transparent border-0">
          查看更多落地项目
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>

      <!-- Case Detail Display -->
      <div class="mb-10 grid md:grid-cols-2 gap-8 items-center">
        <div class="relative rounded-2xl overflow-hidden shadow-2xl group">
          <img
            :src="cases[activeIndex].image"
            :alt="cases[activeIndex].title"
            class="w-full h-64 md:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-ledo-dark/60 to-transparent"></div>
        </div>
        <div>
          <h3 class="text-2xl md:text-3xl font-bold text-white mb-3">{{ cases[activeIndex].title }}</h3>
          <div class="flex items-center gap-4 mb-4 text-white/70 text-sm">
            <span class="flex items-center gap-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {{ cases[activeIndex].year }}
            </span>
            <span class="flex items-center gap-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {{ cases[activeIndex].location }}
            </span>
          </div>
          <p class="text-white/80 leading-relaxed mb-6">{{ cases[activeIndex].desc }}</p>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tag in cases[activeIndex].tags"
              :key="tag"
              class="px-3 py-1 rounded-full bg-white/10 text-white/70 text-xs border border-white/10"
            >
              {{ tag }}
            </span>
          </div>
        </div>
      </div>

      <!-- Card Carousel (Smooth Loop) -->
      <div class="flex items-center gap-4">
        <button
          @click="prev"
          class="flex-shrink-0 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-ledo-gold transition-all"
          aria-label="上一个案例"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div class="flex-1 overflow-hidden" @mouseenter="stopAutoPlay" @mouseleave="startAutoPlay">
          <div
            ref="trackRef"
            class="flex gap-4"
            :class="isTransitioning ? 'transition-transform duration-500' : ''"
            :style="{ transform: `translateX(-${trackOffset}px)` }"
          >
            <div
              v-for="(item, i) in loopItems"
              :key="i"
              class="flex-shrink-0 cursor-pointer"
              :style="{ width: cardWidth + 'px' }"
              @click="goTo(realIndex(i))"
            >
              <div
                class="rounded-xl overflow-hidden border-2 transition-all duration-300"
                :class="realIndex(i) === activeIndex ? 'border-ledo-gold shadow-lg shadow-ledo-gold/20' : 'border-transparent opacity-60 hover:opacity-90'"
              >
                <div class="relative h-32 md:h-40">
                  <img :src="item.image" :alt="item.title" class="w-full h-full object-cover" loading="lazy" />
                  <div class="absolute inset-0 bg-gradient-to-t from-ledo-dark/90 to-transparent flex items-end p-3">
                    <div>
                      <p class="text-white font-bold text-sm">{{ item.shortTitle }}</p>
                      <p class="text-white/60 text-xs">{{ item.location }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          @click="next"
          class="flex-shrink-0 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-ledo-gold transition-all"
          aria-label="下一个案例"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick, inject } from 'vue'

const openContact = inject('openContact')

const base = import.meta.env.BASE_URL

const cases = [
  {
    title: '泡泡玛特合作项目',
    shortTitle: '泡泡玛特',
    year: '20xx年',
    location: '上海万象城',
    image: base + 'images/多张.webp',
    bgImage: base + 'images/多张.webp',
    desc: '高达数米的 IP 雕塑装置落地万象城广场，融合灯光效果与社交媒体打卡体验，成为城市热门地标。限量衍生品同步发售，引发排队热潮。',
    tags: ['IP装置', '灯光效果', '社交媒体打卡', '商业美陈'],
  },
  {
    title: '蒙奇奇合作项目',
    shortTitle: '蒙奇奇',
    year: '近期',
    location: '上海万象城',
    image: base + 'images/猴子.webp',
    bgImage: base + 'images/猴子.webp',
    desc: '经典 IP 蒙奇奇以全新钢雕形态亮相，机械关节设计与经典萌系形象碰撞，吸引各年龄段游客驻足。周边商铺客流量提升显著。',
    tags: ['钢雕工艺', '经典IP', '机械风', '城市地标'],
  },
  {
    title: '吉利猫合作项目',
    shortTitle: '吉利猫',
    year: '近期',
    location: '上海万象城',
    image: base + 'images/章鱼.webp',
    bgImage: base + 'images/章鱼.webp',
    desc: 'Jellycat 标志性章鱼装置，柔和灯光与暖色系材质营造温馨氛围，夜间亮灯后成为最佳拍照打卡点，连续多日登上社交平台热搜。',
    tags: ['灯光装置', '夜间打卡', '柔和材质', '社交热搜'],
  },
]

// Triple the items: [clone-left, original, clone-right]
const loopItems = computed(() => [...cases, ...cases, ...cases])

const activeIndex = ref(0)
const trackRef = ref(null)
const isTransitioning = ref(true)
const trackOffset = ref(0)
const cardWidth = ref(200)
const GAP = 16
const windowWidth = ref(1024)

const visibleCards = computed(() => {
  if (windowWidth.value < 640) return 1
  if (windowWidth.value < 1024) return 2
  return 3
})

const realIndex = (loopI) => loopI % cases.length

const step = () => cardWidth.value + GAP
const BASE = () => cases.length * step() // offset of middle group first item

// Go to a specific case, always choosing the shortest sliding path
const goTo = (targetRealIndex) => {
  activeIndex.value = targetRealIndex
  isTransitioning.value = true

  const s = step()
  const currentOffset = trackOffset.value

  // All 3 possible offsets for this realIndex across clone groups
  const candidates = [
    targetRealIndex * s,                    // left group
    (targetRealIndex + cases.length) * s,   // middle group
    (targetRealIndex + cases.length * 2) * s // right group
  ]

  // Pick the one closest to current offset for shortest slide distance
  let bestOffset = candidates[0]
  let minDist = Math.abs(candidates[0] - currentOffset)
  for (let i = 1; i < candidates.length; i++) {
    const dist = Math.abs(candidates[i] - currentOffset)
    if (dist < minDist) {
      minDist = dist
      bestOffset = candidates[i]
    }
  }

  trackOffset.value = bestOffset
}

const next = () => {
  goTo((activeIndex.value + 1) % cases.length)
}

const prev = () => {
  goTo((activeIndex.value - 1 + cases.length) % cases.length)
}

const onTrackTransitionEnd = () => {
  isTransitioning.value = false
  const s = step()
  const n = cases.length
  // Normalize back to middle group range [n*s, (2n-1)*s]
  while (trackOffset.value >= n * 2 * s) {
    trackOffset.value -= n * s
  }
  while (trackOffset.value < n * s) {
    trackOffset.value += n * s
  }
}

const updateCardWidth = () => {
  windowWidth.value = window.innerWidth
  nextTick(() => {
    if (trackRef.value) {
      const containerWidth = trackRef.value.parentElement.clientWidth
      const v = visibleCards.value
      cardWidth.value = Math.max(100, (containerWidth - GAP * (v - 1)) / v)
      // Snap to correct position after resize
      trackOffset.value = BASE() + activeIndex.value * step()
    }
  })
}

let autoPlayTimer = null
const startAutoPlay = () => {
  stopAutoPlay()
  autoPlayTimer = setInterval(next, 4000)
}
const stopAutoPlay = () => {
  if (autoPlayTimer) { clearInterval(autoPlayTimer); autoPlayTimer = null }
}

onMounted(() => {
  updateCardWidth()
  trackOffset.value = BASE() // start at middle group, first item
  if (trackRef.value) {
    trackRef.value.addEventListener('transitionend', onTrackTransitionEnd)
  }
  window.addEventListener('resize', updateCardWidth)
  startAutoPlay()
})

onUnmounted(() => {
  if (trackRef.value) {
    trackRef.value.removeEventListener('transitionend', onTrackTransitionEnd)
  }
  window.removeEventListener('resize', updateCardWidth)
  stopAutoPlay()
})
</script>
