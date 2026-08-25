<template>
  <header class="bg-gray-950/70 backdrop-blur-xl border-b border-gray-800/80 sticky top-0 z-50 transition-all duration-500 shadow-2xl shadow-blue-950/20">
    <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      
      <!-- Logo va Nomi (3D Hover & Glow Effect) -->
      <router-link to="/" class="flex items-center space-x-3 group cursor-pointer">
        <div class="relative overflow-hidden rounded-2xl border border-blue-500/30 bg-gray-900 shadow-lg shadow-blue-600/20 group-hover:border-blue-400 group-hover:shadow-blue-500/50 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
          <img 
            :src="logoImg" 
            alt="Abdugaffarov Avto Logo" 
            class="w-11 h-11 object-cover transform transition-transform duration-700 ease-out group-hover:scale-110" 
          />
        </div>
        <div class="flex flex-col">
          <h1 class="text-white font-black tracking-widest text-base transition-all duration-300 group-hover:text-blue-400 group-hover:translate-x-1">
            ABDUGAFFAROV
          </h1>
          <p class="text-[10px] text-blue-400 font-bold tracking-[0.25em] uppercase transition-all duration-300 group-hover:translate-x-1">
            Avto Salon
          </p>
        </div>
      </router-link>

      <!-- Desktop Menyu Linklari (3D Pill Hover Effect) -->
      <nav class="hidden md:flex items-center space-x-2 bg-gray-900/60 border border-gray-800/80 p-1.5 rounded-2xl shadow-inner backdrop-blur-md">
        <router-link 
          to="/" 
          class="px-4 py-2 rounded-xl text-xs font-bold text-gray-300 transition-all duration-300 hover:text-white hover:bg-gray-800/80 hover:scale-105 active:scale-95"
          active-class="!bg-blue-600 !text-white shadow-lg shadow-blue-600/40 scale-105"
        >
          Bosh sahifa
        </router-link>

        <router-link 
          to="/sales" 
          class="px-4 py-2 rounded-xl text-xs font-bold text-gray-300 transition-all duration-300 hover:text-white hover:bg-gray-800/80 hover:scale-105 active:scale-95"
          active-class="!bg-blue-600 !text-white shadow-lg shadow-blue-600/40 scale-105"
        >
          Savdo
        </router-link>

        <router-link 
          to="/promotions" 
          class="px-4 py-2 rounded-xl text-xs font-bold text-gray-300 transition-all duration-300 hover:text-white hover:bg-gray-800/80 hover:scale-105 active:scale-95"
          active-class="!bg-blue-600 !text-white shadow-lg shadow-blue-600/40 scale-105"
        >
          Aksiyalar
        </router-link>

        <router-link 
          to="/about" 
          class="px-4 py-2 rounded-xl text-xs font-bold text-gray-300 transition-all duration-300 hover:text-white hover:bg-gray-800/80 hover:scale-105 active:scale-95"
          active-class="!bg-blue-600 !text-white shadow-lg shadow-blue-600/40 scale-105"
        >
          Biz haqimizda
        </router-link>

        <router-link 
          to="/location" 
          class="px-4 py-2 rounded-xl text-xs font-bold text-gray-300 transition-all duration-300 hover:text-white hover:bg-gray-800/80 hover:scale-105 active:scale-95"
          active-class="!bg-blue-600 !text-white shadow-lg shadow-blue-600/40 scale-105"
        >
          Geolokatsiya
        </router-link>
      </nav>

      <!-- Aloqa tugmasi (3D Neon Button) -->
      <div class="hidden lg:flex items-center space-x-4">
        <a 
          href="tel:+998770000000" 
          class="relative group overflow-hidden bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/50 px-5 py-2.5 rounded-2xl text-xs font-black transition-all duration-500 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/60 transform hover:-translate-y-1 active:translate-y-0 active:scale-95 flex items-center gap-2"
        >
          <span class="w-2 h-2 rounded-full bg-blue-400 animate-ping group-hover:bg-white"></span>
          📞 Aloqa: 77 000 00 00
        </a>
      </div>

      <!-- Mobil Burger Menyu Tugmasi -->
      <div class="md:hidden flex items-center">
        <button 
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="bg-gray-900 border border-gray-800 p-2.5 rounded-xl text-gray-300 hover:text-white focus:outline-none transition-transform active:scale-90"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>

    </div>

    <!-- Mobil Dropdown Menyu -->
    <div v-if="isMobileMenuOpen" class="md:hidden bg-gray-950/95 border-b border-gray-800 px-6 py-6 space-y-4 backdrop-blur-2xl animate-fade-in">
      <router-link 
        to="/" 
        @click="isMobileMenuOpen = false" 
        class="block py-2.5 px-4 rounded-xl text-sm font-bold text-gray-300 hover:bg-blue-600 hover:text-white transition-all"
      >
        Bosh sahifa
      </router-link>
      <router-link 
        to="/sales" 
        @click="isMobileMenuOpen = false" 
        class="block py-2.5 px-4 rounded-xl text-sm font-bold text-gray-300 hover:bg-blue-600 hover:text-white transition-all"
      >
        Savdo
      </router-link>
      <router-link 
        to="/promotions" 
        @click="isMobileMenuOpen = false" 
        class="block py-2.5 px-4 rounded-xl text-sm font-bold text-gray-300 hover:bg-blue-600 hover:text-white transition-all"
      >
        Aksiyalar
      </router-link>
      <router-link 
        to="/about" 
        @click="isMobileMenuOpen = false" 
        class="block py-2.5 px-4 rounded-xl text-sm font-bold text-gray-300 hover:bg-blue-600 hover:text-white transition-all"
      >
        Biz haqimizda
      </router-link>
      <router-link 
        to="/location" 
        @click="isMobileMenuOpen = false" 
        class="block py-2.5 px-4 rounded-xl text-sm font-bold text-gray-300 hover:bg-blue-600 hover:text-white transition-all"
      >
        Geolokatsiya
      </router-link>
      
      <div class="pt-2">
        <a 
          href="tel:+998770000000" 
          class="block text-center bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl text-xs transition-all shadow-lg shadow-blue-600/40"
        >
          📞 Aloqa: 77 000 00 00
        </a>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import logoImg from '@/assets/image/logo.png'

const isMobileMenuOpen = ref(false)
</script>