<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-ledo-dark/95 backdrop-blur-md shadow-lg' : 'bg-transparent'"
  >
    <nav class="w-full px-6 md:px-10 py-4 flex items-center justify-between relative">
      <!-- Logo -->
      <button @click="switchTab('home')" class="group cursor-pointer bg-transparent border-0 flex-shrink-0">
        <span class="font-serif italic text-3xl font-bold text-ledo-gold transition-transform group-hover:scale-105">
          Ledo
        </span>
      </button>

      <!-- Desktop Tab Nav (shows when scrolled past hero) - absolute centered -->
      <transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <ul v-show="showTabs" class="hidden md:flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-3 py-2 absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">
          <li v-for="item in navItems" :key="item.id">
            <button
              @click="switchTab(item.id)"
              class="px-6 py-2.5 rounded-full text-base font-bold tracking-wide transition-all duration-300 border-2"
              :class="activeTab === item.id
                ? 'bg-ledo-gold border-ledo-gold text-white shadow-lg shadow-ledo-gold/30'
                : 'text-white/80 hover:text-white border-white/20 hover:border-white/40 bg-transparent'"
            >
              {{ item.label }}
            </button>
          </li>
        </ul>
      </transition>

      <!-- Right: Contact CTA -->
      <button
        v-if="!showContact"
        @click="openContact"
        class="btn-gold text-sm hidden md:inline-flex flex-shrink-0"
      >
        联系我们
      </button>

      <!-- Mobile Menu Button -->
      <button
        class="md:hidden text-white p-2"
        @click="mobileMenuOpen = !mobileMenuOpen"
        aria-label="菜单"
      >
        <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <!-- Mobile Menu -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="mobileMenuOpen" class="md:hidden bg-ledo-dark/95 backdrop-blur-md border-t border-white/10">
        <ul class="px-6 py-4 space-y-2">
          <li v-for="item in navItems" :key="item.id">
            <button
              @click="switchTab(item.id); mobileMenuOpen = false"
              class="block w-full text-left py-2 px-3 rounded-lg transition-colors"
              :class="activeTab === item.id ? 'text-ledo-gold font-bold bg-white/5' : 'text-white/80 hover:text-ledo-gold'"
            >
              {{ item.label }}
            </button>
          </li>
          <li v-if="!showContact">
            <button
              @click="openContact(); mobileMenuOpen = false"
              class="block w-full text-left py-2 px-3 text-ledo-gold font-bold"
            >
              联系我们
            </button>
          </li>
        </ul>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, inject } from 'vue'

const activeTab = inject('activeTab')
const switchTab = inject('switchTab')
const openContact = inject('openContact')
const showContact = inject('showContact')

const scrolled = ref(false)
const mobileMenuOpen = ref(false)
const showTabs = ref(false)

const navItems = [
  { id: 'home', label: '首页' },
  { id: 'cases', label: '过往案例' },
  { id: 'process', label: '定制流程' },
]

const handleScroll = () => {
  const y = window.scrollY
  scrolled.value = y > 60
  showTabs.value = y > window.innerHeight * 0.7
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>
