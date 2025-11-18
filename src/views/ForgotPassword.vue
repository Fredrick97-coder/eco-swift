<template>
  <AuthLayout subtitle="No worries! We'll help you reset your password and get back to shopping.">
    <div>
      <!-- Header -->
      <div class="mb-8">
        <h2 class="text-3xl font-light text-primary dark:text-gray-100 mb-2">
          Forgot Password
        </h2>
        <p class="text-gray-600 dark:text-gray-400">
          Remember your password?
          <router-link
            to="/login"
            class="text-accent hover:text-accent/80 font-medium"
          >
            Sign in
          </router-link>
        </p>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleForgotPassword" class="space-y-6">
        <!-- Email -->
        <div>
          <label
            for="email"
            class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Email Address
          </label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            required
            placeholder="you@example.com"
            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
          />
          <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
            We'll send you a link to reset your password
          </p>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          class="w-full bg-primary dark:bg-gray-800 text-light dark:text-gray-100 py-3 px-6 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
        >
          Send Reset Link
        </button>

        <!-- Back to Login -->
        <div class="text-center">
          <router-link
            to="/login"
            class="text-sm text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
          >
            ← Back to Sign In
          </router-link>
        </div>
      </form>
    </div>
  </AuthLayout>
</template>

<script setup lang="ts">
import { ref } from "vue";
import AuthLayout from "@/components/auth/AuthLayout.vue";

const form = ref({
  email: "",
});

const handleForgotPassword = () => {
  // TODO: Implement forgot password logic
  console.log("Forgot password:", form.value);
  // router.push("/verify-otp");
};
</script>

