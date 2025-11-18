<template>
  <div
    :class="[
      'animate-pulse bg-gray-200 dark:bg-gray-700 rounded',
      width,
      height,
      className,
    ]"
    :style="style"
  >
    <div
      class="h-full w-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 rounded animate-shimmer"
    ></div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  width?: string;
  height?: string;
  className?: string;
  style?: Record<string, string>;
}

withDefaults(defineProps<Props>(), {
  width: "w-full",
  height: "h-4",
  className: "",
  style: () => ({}),
});
</script>

<style scoped>
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

.animate-shimmer {
  background-size: 2000px 100%;
  animation: shimmer 2s infinite linear;
}
</style>

