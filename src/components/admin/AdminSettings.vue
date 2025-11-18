<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h2 class="text-2xl font-light text-primary dark:text-gray-100">
        Settings
      </h2>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        Manage your admin account settings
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
              Name
            </label>
            <input
              v-model="profile.name"
              type="text"
              required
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
              required
              class="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>

        <div class="flex justify-end pt-4">
          <button
            type="submit"
            :disabled="profileLoading"
            class="px-6 py-2 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="profileLoading">Saving...</span>
            <span v-else>Save Changes</span>
          </button>
        </div>
      </form>
    </div>

    <!-- Password Reset -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
        Change Password
      </h3>
      <form @submit.prevent="handleChangePassword" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Current Password
          </label>
          <input
            v-model="passwordForm.oldPassword"
            type="password"
            required
            placeholder="Enter your current password"
            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              New Password
            </label>
            <input
              v-model="passwordForm.newPassword"
              type="password"
              required
              placeholder="Enter new password"
              class="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Must be at least 8 characters
            </p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Confirm New Password
            </label>
            <input
              v-model="passwordForm.confirmPassword"
              type="password"
              required
              placeholder="Confirm new password"
              class="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>

        <!-- Error Message -->
        <div
          v-if="passwordError"
          class="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
        >
          <p class="text-sm text-red-600 dark:text-red-400">{{ passwordError }}</p>
        </div>

        <div class="flex justify-end pt-4">
          <button
            type="submit"
            :disabled="passwordLoading"
            class="px-6 py-2 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="passwordLoading">Updating...</span>
            <span v-else>Update Password</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { useMutation, useQuery } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import { useAuthStore } from "@/stores/auth";
import { useToastStore } from "@/stores/toast";

const authStore = useAuthStore();
const toastStore = useToastStore();

const profile = ref({
  name: "",
  email: "",
});

const passwordForm = ref({
  oldPassword: "",
  newPassword: "",
  confirmPassword: "",
});

const profileLoading = ref(false);
const passwordLoading = ref(false);
const passwordError = ref("");

// GraphQL Queries and Mutations
const ME_QUERY = gql`
  query Me {
    me {
      id
      name
      email
      avatar
    }
  }
`;

const UPDATE_USER_MUTATION = gql`
  mutation UpdateUser($input: UpdateUserInput!) {
    updateUser(input: $input) {
      id
      name
      email
      avatar
    }
  }
`;

const CHANGE_PASSWORD_MUTATION = gql`
  mutation ChangePassword($oldPassword: String!, $newPassword: String!) {
    changePassword(oldPassword: $oldPassword, newPassword: $newPassword)
  }
`;

const { result: meResult, refetch: refetchMe } = useQuery(ME_QUERY);
const { mutate: updateUserMutation } = useMutation(UPDATE_USER_MUTATION);
const { mutate: changePasswordMutation } = useMutation(CHANGE_PASSWORD_MUTATION);

// Load user data and ensure auth is loaded
onMounted(() => {
  // Ensure auth store is loaded
  if (!authStore.isAuthenticated || !authStore.token) {
    authStore.loadFromLocalStorage();
  }
  refetchMe();
});

// Watch for user data
watch(
  () => meResult.value,
  (result) => {
    if (result?.me) {
      profile.value = {
        name: result.me.name || "",
        email: result.me.email || "",
      };
    }
  },
  { immediate: true }
);

const handleUpdateProfile = async () => {
  profileLoading.value = true;

  try {
    const result = await updateUserMutation({
      input: {
        name: profile.value.name,
        email: profile.value.email,
      },
    });

    if (result?.data?.updateUser) {
      // Update auth store
      if (authStore.user) {
        authStore.user.name = result.data.updateUser.name;
        authStore.user.email = result.data.updateUser.email;
        authStore.saveToLocalStorage();
      }

      toastStore.success("Profile updated successfully");
      refetchMe();
    }
  } catch (err: any) {
    toastStore.error(err.message || "Failed to update profile");
  } finally {
    profileLoading.value = false;
  }
};

const handleChangePassword = async () => {
  passwordError.value = "";
  passwordLoading.value = true;

  try {
    // Ensure auth store is loaded
    if (!authStore.isAuthenticated || !authStore.token) {
      authStore.loadFromLocalStorage();
    }

    // Check if user is authenticated
    if (!authStore.isAuthenticated || !authStore.token) {
      passwordError.value = "You must be logged in to change your password";
      toastStore.error("Please log in again");
      passwordLoading.value = false;
      return;
    }

    // Validate password length
    if (passwordForm.value.newPassword.length < 8) {
      passwordError.value = "Password must be at least 8 characters";
      passwordLoading.value = false;
      return;
    }

    // Validate password match
    if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
      passwordError.value = "New passwords do not match";
      passwordLoading.value = false;
      return;
    }

    const result = await changePasswordMutation({
      oldPassword: passwordForm.value.oldPassword,
      newPassword: passwordForm.value.newPassword,
    });

    if (result?.data?.changePassword) {
      toastStore.success("Password changed successfully");
      
      // Reset form
      passwordForm.value = {
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      };
    }
  } catch (err: any) {
    passwordError.value = err.message || "Failed to change password";
    toastStore.error(passwordError.value);
  } finally {
    passwordLoading.value = false;
  }
};
</script>

