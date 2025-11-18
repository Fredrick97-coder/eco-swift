<template>
  <button
    @click="handleToggle"
    class="relative p-2 rounded-lg transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 dark:focus:ring-offset-gray-800"
    :aria-label="
      theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
    "
  >
    <Transition name="theme-icon" mode="out-in">
      <SunIcon
        v-if="theme === 'dark'"
        key="sun"
        class="w-6 h-6 cursor-pointer"
        :class="iconColor"
      />
      <MoonIcon
        v-else
        key="moon"
        class="w-6 h-6 cursor-pointer"
        :class="iconColor"
      />
    </Transition>
  </button>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useThemeStore } from "@/stores/theme";
import { SunIcon, MoonIcon } from "@heroicons/vue/24/outline";
import { computed } from "vue";

const themeStore = useThemeStore();
const { theme } = storeToRefs(themeStore);

const handleToggle = () => {
  themeStore.toggleTheme();
};

const props = defineProps<{
  color: string;
}>();

const color = computed(() => {
  return props.color || "gray";
});

const iconColor = computed(() => {
  return color.value === "gray"
    ? "text-gray-700 dark:text-light"
    : "text-light";
});
</script>

<style scoped>
.theme-icon-enter-active,
.theme-icon-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.theme-icon-enter-from {
  opacity: 0;
  transform: rotate(-90deg) scale(0.8);
}

.theme-icon-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.8);
}
</style>
