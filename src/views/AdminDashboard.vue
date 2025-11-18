<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h1 class="text-4xl font-bold text-primary dark:text-gray-100 mb-2">
              Admin Dashboard
            </h1>
            <p class="text-lg text-gray-600 dark:text-gray-400">
              Manage categories and platform settings
            </p>
          </div>
          <div class="flex items-center gap-4">
            <RouterLink
              to="/"
              class="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-accent dark:hover:text-accent transition-colors"
            >
              <ShoppingBagIcon class="w-5 h-5" />
              <span>Back to Store</span>
            </RouterLink>
            <button
              @click="handleLogout"
              class="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors"
            >
              <ArrowRightOnRectangleIcon class="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Tabs -->
      <div class="border-b border-gray-200 dark:border-gray-700 mb-6">
        <nav class="-mb-px flex space-x-8">
          <button
            @click="activeTab = 'categories'"
            :class="[
              'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
              activeTab === 'categories'
                ? 'border-accent text-accent'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300',
            ]"
          >
            Categories
          </button>
          <button
            @click="activeTab = 'settings'"
            :class="[
              'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
              activeTab === 'settings'
                ? 'border-accent text-accent'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300',
            ]"
          >
            Settings
          </button>
        </nav>
      </div>

      <!-- Categories Tab -->
      <div v-if="activeTab === 'categories'">
        <CategoryManagement />
      </div>

      <!-- Settings Tab -->
      <div v-if="activeTab === 'settings'">
        <AdminSettings />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { RouterLink } from "vue-router";
import { ShoppingBagIcon, ArrowRightOnRectangleIcon } from "@heroicons/vue/24/outline";
import CategoryManagement from "@/components/admin/CategoryManagement.vue";
import AdminSettings from "@/components/admin/AdminSettings.vue";
import { useAuthStore } from "@/stores/auth";
import { useToastStore } from "@/stores/toast";

const router = useRouter();
const authStore = useAuthStore();
const toastStore = useToastStore();
const activeTab = ref("categories");

const handleLogout = () => {
  authStore.logout();
  toastStore.success("You have been logged out successfully");
  router.push("/");
};
</script>

