<template>
  <AuthLayout subtitle="Join Eco Swift and start your sustainable shopping journey today.">
    <div>
      <!-- Header -->
      <div class="mb-8">
        <h2 class="text-3xl font-light text-primary dark:text-gray-100 mb-2">
          Create Account
        </h2>
        <p class="text-gray-600 dark:text-gray-400">
          Already have an account?
          <router-link
            to="/login"
            class="text-accent hover:text-accent/80 font-medium"
          >
            Sign in
          </router-link>
        </p>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSignup" class="space-y-6">
        <!-- Full Name -->
        <div>
          <label
            for="fullName"
            class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Full Name
          </label>
          <input
            id="fullName"
            v-model="form.fullName"
            type="text"
            required
            placeholder="John Doe"
            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
          />
        </div>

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
        </div>

        <!-- Password -->
        <div>
          <label
            for="password"
            class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Password
          </label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            required
            placeholder="Create a password"
            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
          />
          <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Must be at least 8 characters
          </p>
        </div>

        <!-- Confirm Password -->
        <div>
          <label
            for="confirmPassword"
            class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            v-model="form.confirmPassword"
            type="password"
            required
            placeholder="Confirm your password"
            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
          />
        </div>

        <!-- Account Type Selection -->
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            I want to join as
          </label>
          <div class="grid grid-cols-2 gap-4">
            <!-- Buyer Option -->
            <button
              type="button"
              @click="form.role = 'buyer'"
              :class="[
                'relative p-4 border-2 rounded-lg transition-all duration-200 text-left',
                form.role === 'buyer'
                  ? 'border-accent bg-accent/10 dark:bg-accent/20'
                  : 'border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600',
              ]"
            >
              <div class="flex items-center gap-3">
                <div
                  :class="[
                    'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all',
                    form.role === 'buyer'
                      ? 'border-accent bg-accent'
                      : 'border-gray-400 dark:border-gray-500',
                  ]"
                >
                  <div
                    v-if="form.role === 'buyer'"
                    class="w-2 h-2 rounded-full bg-white"
                  ></div>
                </div>
                <div>
                  <div class="font-medium text-primary dark:text-gray-100">
                    Buyer
                  </div>
                  <div class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    Shop products
                  </div>
                </div>
              </div>
            </button>

            <!-- Vendor Option -->
            <button
              type="button"
              @click="form.role = 'vendor'"
              :class="[
                'relative p-4 border-2 rounded-lg transition-all duration-200 text-left',
                form.role === 'vendor'
                  ? 'border-accent bg-accent/10 dark:bg-accent/20'
                  : 'border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600',
              ]"
            >
              <div class="flex items-center gap-3">
                <div
                  :class="[
                    'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all',
                    form.role === 'vendor'
                      ? 'border-accent bg-accent'
                      : 'border-gray-400 dark:border-gray-500',
                  ]"
                >
                  <div
                    v-if="form.role === 'vendor'"
                    class="w-2 h-2 rounded-full bg-white"
                  ></div>
                </div>
                <div>
                  <div class="font-medium text-primary dark:text-gray-100">
                    Vendor
                  </div>
                  <div class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    Sell products
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>

        <!-- Terms & Conditions -->
        <div class="flex items-start">
          <label
            for="terms"
            class="flex items-start cursor-pointer group"
          >
            <div class="relative mt-0.5">
              <input
                id="terms"
                v-model="form.acceptTerms"
                type="checkbox"
                required
                class="sr-only"
              />
              <div
                :class="[
                  'w-5 h-5 rounded-md border-2 transition-all duration-200 flex items-center justify-center flex-shrink-0',
                  form.acceptTerms
                    ? 'bg-accent border-accent shadow-sm'
                    : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 group-hover:border-accent/50',
                ]"
              >
                <svg
                  v-if="form.acceptTerms"
                  class="w-3.5 h-3.5 text-primary dark:text-gray-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="3"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>
            <span class="ml-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              I agree to the
              <a href="#" class="text-accent hover:text-accent/80 font-medium">Terms of Service</a>
              and
              <a href="#" class="text-accent hover:text-accent/80 font-medium">Privacy Policy</a>
            </span>
          </label>
        </div>

        <!-- Error Message -->
        <div v-if="error" class="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p class="text-sm text-red-600 dark:text-red-400">{{ error }}</p>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-primary dark:bg-gray-800 text-light dark:text-gray-100 py-3 px-6 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="loading">Creating account...</span>
          <span v-else>Create Account</span>
        </button>

        <!-- Divider -->
        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-300 dark:border-gray-700"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-white dark:bg-gray-900 text-gray-500">
              Or sign up with
            </span>
          </div>
        </div>

        <!-- Social Signup -->
        <div class="grid grid-cols-2 gap-4">
          <button
            type="button"
            class="flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span class="text-sm font-medium text-gray-700 dark:text-gray-300">Google</span>
          </button>
          <button
            type="button"
            class="flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
              />
            </svg>
            <span class="text-sm font-medium text-gray-700 dark:text-gray-300">GitHub</span>
          </button>
        </div>
      </form>
    </div>
  </AuthLayout>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useMutation } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import type { UserRole } from "@/stores/auth";
import { useAuthStore } from "@/stores/auth";
import { useToastStore } from "@/stores/toast";
import AuthLayout from "@/components/auth/AuthLayout.vue";

const router = useRouter();
const authStore = useAuthStore();
const toastStore = useToastStore();

const form = ref({
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "buyer" as UserRole,
  acceptTerms: false,
});

const error = ref<string>("");
const loading = ref(false);

const REGISTER_MUTATION = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      token
      user {
        id
        name
        email
        role
        avatar
      }
    }
  }
`;

const { mutate: registerMutation } = useMutation(REGISTER_MUTATION);

const handleSignup = async () => {
  error.value = "";
  loading.value = true;

  try {
    // Validation
    if (form.value.password.length < 8) {
      error.value = "Password must be at least 8 characters";
      loading.value = false;
      return;
    }

    if (form.value.password !== form.value.confirmPassword) {
      error.value = "Passwords do not match";
      loading.value = false;
      return;
    }

    if (!form.value.acceptTerms) {
      error.value = "Please accept the terms and conditions";
      loading.value = false;
      return;
    }

    const result = await registerMutation({
      input: {
        name: form.value.fullName,
        email: form.value.email,
        password: form.value.password,
        role: form.value.role.toUpperCase(),
      },
    });

    if (result?.data?.register) {
      const { token, user } = result.data.register;
      
      // Debug: Log the response
      console.log('Register response:', { token, user });
      
      // Map role from backend (BUYER/VENDOR) to frontend (buyer/vendor)
      const userRole = user.role?.toLowerCase() as UserRole;
      
      // Ensure we have all required fields
      if (!user.id || !user.name || !user.email || !userRole) {
        throw new Error('Invalid user data received from server');
      }
      
      const userData = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: userRole,
        avatar: user.avatar || undefined,
      };
      
      console.log('Storing user data:', userData);
      
      authStore.login(userData, token);
      
      // Show success toast
      toastStore.success(`Account created successfully! Welcome, ${user.name}!`);

      // Navigate based on role
      if (userRole === "vendor") {
        router.push("/vendor");
      } else {
        router.push("/");
      }
    }
  } catch (err: any) {
    const errorMessage = err.message || "Failed to create account. Please try again.";
    error.value = errorMessage;
    toastStore.error(errorMessage);
    console.error("Signup error:", err);
  } finally {
    loading.value = false;
  }
};
</script>

