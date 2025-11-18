<template>
  <div
    class="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300"
  >
    <Header />
    <Hero />
    <FeaturedCategories />
    <FeaturedProducts />
    <Benefits />
    <Newsletter />
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Header from "@/components/ui/Header.vue";
import Hero from "@/components/home/Hero.vue";
import FeaturedCategories from "@/components/home/FeaturedCategories.vue";
import FeaturedProducts from "@/components/home/FeaturedProducts.vue";
import Benefits from "@/components/home/Benefits.vue";
import Newsletter from "@/components/home/Newsletter.vue";
import Footer from "@/components/ui/Footer.vue";
</script>
