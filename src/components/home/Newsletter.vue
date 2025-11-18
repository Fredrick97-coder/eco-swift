<template>
  <section id="newsletter" class="py-16 bg-gradient-to-r from-primary to-secondary dark:from-gray-800 dark:to-gray-900">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-3xl sm:text-4xl font-bold text-light dark:text-gray-100 mb-4">
        Stay Updated
      </h2>
      <p class="text-lg text-light/90 dark:text-gray-300 mb-8">
        Subscribe to our newsletter for exclusive deals and sustainability tips
      </p>

      <form
        @submit.prevent="handleSubscribe"
        class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
      >
        <input
          v-model="email"
          type="email"
          placeholder="Enter your email"
          required
          class="flex-1 px-6 py-3 rounded-lg bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm border border-light/30 dark:border-gray-700 text-light dark:text-gray-100 placeholder-light/70 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
        />
        <button
          type="submit"
          class="bg-accent hover:bg-accent/80 text-primary font-bold px-8 py-3 rounded-lg transition-colors duration-200"
        >
          Subscribe
        </button>
      </form>

      <p class="text-sm text-light/80 dark:text-gray-400 mt-4">
        We respect your privacy. Unsubscribe at any time.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue";

const email = ref("");

const handleSubscribe = () => {
  // TODO: Implement newsletter subscription
  console.log("Subscribing:", email.value);
  alert("Thank you for subscribing!");
  email.value = "";
};
</script>

