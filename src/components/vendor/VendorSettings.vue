<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h2 class="text-2xl font-light text-primary dark:text-gray-100">
        Settings
      </h2>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        Manage your vendor account settings
      </p>
    </div>

    <!-- Profile Settings -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
        Profile Information
      </h3>
      <form @submit.prevent="handleUpdateProfile" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Business Name
            </label>
            <input
              v-model="profile.businessName"
              type="text"
              class="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Email
            </label>
            <input
              v-model="profile.email"
              type="email"
              class="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Phone
            </label>
            <input
              v-model="profile.phone"
              type="tel"
              class="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Website
            </label>
            <input
              v-model="profile.website"
              type="url"
              class="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Description
          </label>
          <textarea
            v-model="profile.description"
            rows="4"
            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
          ></textarea>
        </div>
        <button
          type="submit"
          class="bg-primary dark:bg-gray-800 text-light dark:text-gray-100 px-6 py-2 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
        >
          Save Changes
        </button>
      </form>
    </div>

    <!-- Store Settings -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
        Store Settings
      </h3>
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-primary dark:text-gray-100">
              Store Status
            </p>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Control whether your store is visible to customers
            </p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input
              v-model="storeSettings.isActive"
              type="checkbox"
              class="sr-only peer"
            />
            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent/20 dark:peer-focus:ring-accent/40 dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-accent"></div>
          </label>
        </div>
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-primary dark:text-gray-100">
              Accept New Orders
            </p>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Allow customers to place new orders
            </p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input
              v-model="storeSettings.acceptOrders"
              type="checkbox"
              class="sr-only peer"
            />
            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent/20 dark:peer-focus:ring-accent/40 dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-accent"></div>
          </label>
        </div>
      </div>
    </div>

    <!-- Notification Settings -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
        Notification Preferences
      </h3>
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-primary dark:text-gray-100">
              Email Notifications
            </p>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Receive email notifications for new orders
            </p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input
              v-model="notifications.email"
              type="checkbox"
              class="sr-only peer"
            />
            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent/20 dark:peer-focus:ring-accent/40 dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-accent"></div>
          </label>
        </div>
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium text-primary dark:text-gray-100">
              Low Stock Alerts
            </p>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Get notified when product stock is low
            </p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input
              v-model="notifications.lowStock"
              type="checkbox"
              class="sr-only peer"
            />
            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent/20 dark:peer-focus:ring-accent/40 dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-accent"></div>
          </label>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore } from "@/stores/auth";
import { useToastStore } from "@/stores/toast";

const authStore = useAuthStore();
const toastStore = useToastStore();

const profile = ref({
  businessName: authStore.user?.name || "",
  email: authStore.user?.email || "",
  phone: "",
  website: "",
  description: "",
});

const storeSettings = ref({
  isActive: true,
  acceptOrders: true,
});

const notifications = ref({
  email: true,
  lowStock: true,
});

const handleUpdateProfile = () => {
  // TODO: Implement GraphQL mutation to update profile
  toastStore.success("Profile updated successfully");
};
</script>

