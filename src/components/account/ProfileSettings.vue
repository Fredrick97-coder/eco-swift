<template>
  <div class="space-y-8">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-light text-primary dark:text-gray-100 mb-2">
        Profile Settings
      </h1>
      <p class="text-gray-600 dark:text-gray-400">
        Manage your account information and preferences.
      </p>
    </div>

    <!-- Profile Information -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
        Personal Information
      </h3>
      <div class="space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              First Name
            </label>
            <input
              v-model="profile.firstName"
              type="text"
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Last Name
            </label>
            <input
              v-model="profile.lastName"
              type="text"
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Email Address
          </label>
          <input
            v-model="profile.email"
            type="email"
            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Phone Number
          </label>
          <input
            v-model="profile.phone"
            type="tel"
            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div class="flex justify-end">
          <button
            @click="handleSaveProfile"
            class="px-6 py-3 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>

    <!-- Addresses -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <div class="flex items-center justify-between mb-6">
        <h3 class="text-xl font-light text-primary dark:text-gray-100">
          Saved Addresses
        </h3>
        <button
          @click="showAddAddress = true"
          class="px-4 py-2 bg-accent text-primary rounded-lg font-medium hover:bg-accent/80 transition-colors"
        >
          Add Address
        </button>
      </div>
      <div class="space-y-4">
        <div
          v-for="address in addresses"
          :key="address.id"
          class="flex items-start justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
        >
          <div>
            <div class="font-medium text-primary dark:text-gray-100 mb-1">
              {{ address.label }}
            </div>
            <div class="text-sm text-gray-600 dark:text-gray-400">
              {{ address.street }}, {{ address.city }}, {{ address.state }} {{ address.zipCode }}
            </div>
          </div>
          <div class="flex gap-2">
            <button
              @click="handleEditAddress(address.id)"
              class="text-sm text-accent hover:text-accent/80 font-medium"
            >
              Edit
            </button>
            <button
              @click="handleDeleteAddress(address.id)"
              class="text-sm text-red-600 hover:text-red-700 font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Password Change -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
        Change Password
      </h3>
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Current Password
          </label>
          <input
            v-model="password.current"
            type="password"
            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            New Password
          </label>
          <input
            v-model="password.new"
            type="password"
            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Confirm New Password
          </label>
          <input
            v-model="password.confirm"
            type="password"
            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div class="flex justify-end">
          <button
            @click="handleChangePassword"
            class="px-6 py-3 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
          >
            Update Password
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const profile = ref({
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  phone: "+1 (555) 123-4567",
});

const addresses = ref([
  {
    id: "1",
    label: "Home",
    street: "123 Main St",
    city: "Los Angeles",
    state: "CA",
    zipCode: "90001",
  },
  {
    id: "2",
    label: "Work",
    street: "456 Business Ave",
    city: "Los Angeles",
    state: "CA",
    zipCode: "90002",
  },
]);

const password = ref({
  current: "",
  new: "",
  confirm: "",
});

const showAddAddress = ref(false);

const handleSaveProfile = () => {
  // TODO: Implement save profile
  console.log("Save profile:", profile.value);
};

const handleEditAddress = (id: string) => {
  // TODO: Implement edit address
  console.log("Edit address:", id);
};

const handleDeleteAddress = (id: string) => {
  // TODO: Implement delete address
  const index = addresses.value.findIndex((a) => a.id === id);
  if (index > -1) {
    addresses.value.splice(index, 1);
  }
};

const handleChangePassword = () => {
  // TODO: Implement change password
  console.log("Change password");
};
</script>

