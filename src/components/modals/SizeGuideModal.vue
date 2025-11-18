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
          class="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden"
          @click.stop
        >
          <!-- Header -->
          <div class="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 class="text-2xl font-light text-primary dark:text-gray-100">
              Size Guide
            </h2>
            <button
              @click="close"
              class="w-10 h-10 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <XMarkIcon class="w-6 h-6 text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          <!-- Content -->
          <div class="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
            <!-- Size Table -->
            <div class="overflow-x-auto mb-6">
              <table class="w-full text-left">
                <thead>
                  <tr class="border-b border-gray-200 dark:border-gray-700">
                    <th class="pb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                      Size
                    </th>
                    <th class="pb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                      Chest (inches)
                    </th>
                    <th class="pb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                      Waist (inches)
                    </th>
                    <th class="pb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                      Length (inches)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="size in sizeGuide"
                    :key="size.size"
                    class="border-b border-gray-100 dark:border-gray-800"
                  >
                    <td class="py-3 font-medium text-primary dark:text-gray-100">
                      {{ size.size }}
                    </td>
                    <td class="py-3 text-gray-600 dark:text-gray-400">
                      {{ size.chest }}
                    </td>
                    <td class="py-3 text-gray-600 dark:text-gray-400">
                      {{ size.waist }}
                    </td>
                    <td class="py-3 text-gray-600 dark:text-gray-400">
                      {{ size.length }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Measurement Guide -->
            <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
              <h3 class="text-lg font-medium text-primary dark:text-gray-100 mb-4">
                How to Measure
              </h3>
              <div class="space-y-3 text-sm text-gray-700 dark:text-gray-300">
                <div class="flex items-start gap-3">
                  <div class="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span class="text-accent font-bold text-xs">1</span>
                  </div>
                  <p>
                    <strong>Chest:</strong> Measure around the fullest part of your chest, keeping the tape level.
                  </p>
                </div>
                <div class="flex items-start gap-3">
                  <div class="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span class="text-accent font-bold text-xs">2</span>
                  </div>
                  <p>
                    <strong>Waist:</strong> Measure around your natural waistline, typically the narrowest part of your torso.
                  </p>
                </div>
                <div class="flex items-start gap-3">
                  <div class="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span class="text-accent font-bold text-xs">3</span>
                  </div>
                  <p>
                    <strong>Length:</strong> Measure from the top of the shoulder to the desired hem length.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { watch } from "vue";
import { XMarkIcon } from "@heroicons/vue/24/outline";

interface Props {
  isOpen: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  close: [];
}>();

const sizeGuide = [
  { size: "XS", chest: "32-34", waist: "26-28", length: "26" },
  { size: "S", chest: "36-38", waist: "30-32", length: "27" },
  { size: "M", chest: "40-42", waist: "34-36", length: "28" },
  { size: "L", chest: "44-46", waist: "38-40", length: "29" },
  { size: "XL", chest: "48-50", waist: "42-44", length: "30" },
  { size: "XXL", chest: "52-54", waist: "46-48", length: "31" },
];

const close = () => {
  emit("close");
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

