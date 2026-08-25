<template>
  <div id="app" class="bg-gray-950 min-h-screen text-white flex flex-col justify-between">
    <div>
      <Navbar />
      <router-view />
    </div>
    <Footer />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue';
import Footer from '@/components/Footer.vue';
</script>

<style>
* {
  max-width: 100%;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: sans-serif;
}

#app{
  width: 100%;
}
</style>