<template>
  <div class="max-h-96 overflow-y-auto">
    <div class="space-y-2">
      <div
        v-for="i in count"
        :key="i"
        class="flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-lg"
      >
        <!-- Image Skeleton -->
        <Skeleton width="w-16" height="h-16" className="rounded-lg flex-shrink-0" />
        
        <!-- Content Skeleton -->
        <div class="flex-1 min-w-0">
          <Skeleton width="w-3/4" height="h-5" className="mb-2" />
          <Skeleton width="w-1/2" height="h-4" />
        </div>
        
        <!-- Price Skeleton -->
        <Skeleton width="w-20" height="h-5" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Skeleton from "./Skeleton.vue";

interface Props {
  count?: number;
}

withDefaults(defineProps<Props>(), {
  count: 5,
});
</script>

