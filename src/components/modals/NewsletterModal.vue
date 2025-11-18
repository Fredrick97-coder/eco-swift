<template>
  <Transition
    enter-active-class="transition-opacity duration-300"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-300"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 overflow-y-auto"
      @click.self="close"
    >
      <!-- Backdrop -->
      <div class="fixed inset-0 bg-black/60 backdrop-blur-sm"></div>

      <!-- Modal -->
      <div class="relative min-h-screen flex items-center justify-center p-4">
        <div
          class="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
          @click.stop
        >
          <!-- Close Button -->
          <button
            @click="close"
            class="absolute top-4 right-4 z-10 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <XMarkIcon class="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </button>

          <!-- Content -->
          <div class="p-8 text-center">
            <div class="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <EnvelopeIcon class="w-10 h-10 text-accent" />
            </div>
            <h2 class="text-3xl font-light text-primary dark:text-gray-100 mb-4">
              Stay in the Loop!
            </h2>
            <p class="text-gray-600 dark:text-gray-400 mb-8">
              Subscribe to our newsletter and get 10% off your first order. Plus, be the first to know about new sustainable products and exclusive deals.
            </p>

            <form @submit.prevent="handleSubscribe" class="space-y-4">
              <input
                v-model="email"
                type="email"
                placeholder="Enter your email"
                required
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <div class="flex items-center">
                <input
                  id="newsletter-terms"
                  v-model="acceptTerms"
                  type="checkbox"
                  required
                  class="w-4 h-4 text-accent border-gray-300 dark:border-gray-700 rounded focus:ring-accent"
                />
                <label
                  for="newsletter-terms"
                  class="ml-2 text-sm text-gray-600 dark:text-gray-400"
                >
                  I agree to receive marketing emails
                </label>
              </div>
              <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full bg-primary dark:bg-gray-800 text-light dark:text-gray-100 py-3 px-6 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
              >
                <span v-if="!isSubmitting">Subscribe & Get 10% Off</span>
                <span v-else>Subscribing...</span>
              </button>
            </form>

            <button
              @click="handleDontShowAgain"
              class="mt-4 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
            >
              Don't show this again
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { XMarkIcon, EnvelopeIcon } from "@heroicons/vue/24/outline";

interface Props {
  isOpen: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  close: [];
  subscribe: [email: string];
}>();

const email = ref("");
const acceptTerms = ref(false);
const isSubmitting = ref(false);

const handleSubscribe = async () => {
  isSubmitting.value = true;
  // TODO: Implement newsletter subscription
  await new Promise((resolve) => setTimeout(resolve, 1000));
  emit("subscribe", email.value);
  isSubmitting.value = false;
  close();
};

const handleDontShowAgain = () => {
  localStorage.setItem("newsletterModalDismissed", "true");
  close();
};

const close = () => {
  emit("close");
  email.value = "";
  acceptTerms.value = false;
};

watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }
);
</script>

