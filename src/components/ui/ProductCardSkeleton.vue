<template>
  <div
    :class="[
      'relative bg-white dark:bg-gray-900 overflow-hidden',
      variant === 'large' && 'md:col-span-2 lg:row-span-2',
    ]"
  >
    <!-- Large Variant -->
    <div v-if="variant === 'large'" class="relative h-full min-h-[600px]">
      <div class="grid md:grid-cols-2 h-full">
        <!-- Image Skeleton -->
        <div class="relative bg-gray-100 dark:bg-gray-800">
          <Skeleton width="w-full" height="h-full" />
        </div>

        <!-- Content Skeleton -->
        <div
          class="p-8 lg:p-12 flex flex-col justify-center bg-white dark:bg-gray-900"
        >
          <Skeleton width="w-20" height="h-4" className="mb-4" />
          <Skeleton width="w-3/4" height="h-10" className="mb-4" />
          <Skeleton width="w-full" height="h-4" className="mb-2" />
          <Skeleton width="w-5/6" height="h-4" className="mb-8" />
          <Skeleton width="w-32" height="h-8" className="mb-8" />
          <div class="flex gap-3">
            <Skeleton width="flex-1" height="h-12" />
            <Skeleton width="w-12" height="h-12" />
          </div>
        </div>
      </div>
    </div>

    <!-- Standard Variant -->
    <div v-else class="relative bg-white dark:bg-gray-900 overflow-hidden">
      <!-- Image Skeleton -->
      <div class="relative aspect-square bg-gray-50 dark:bg-gray-800">
        <Skeleton width="w-full" height="h-full" />
      </div>

      <!-- Content Skeleton -->
      <div class="p-4">
        <Skeleton width="w-3/4" height="h-5" className="mb-2" />
        <Skeleton width="w-1/2" height="h-4" className="mb-4" />
        <div class="flex items-center justify-between mb-4">
          <Skeleton width="w-24" height="h-6" />
          <Skeleton width="w-10" height="h-10" className="rounded-full" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Skeleton from "./Skeleton.vue";

interface Props {
  variant?: "small" | "medium" | "large";
}

withDefaults(defineProps<Props>(), {
  variant: "small",
});
</script>
