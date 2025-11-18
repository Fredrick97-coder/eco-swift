<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
    <div class="flex items-center justify-between mb-4">
      <div
        class="w-12 h-12 rounded-lg flex items-center justify-center"
        :class="iconBgColor"
      >
        <component :is="iconComponent" class="w-6 h-6" :class="iconColor" />
      </div>
      <span
        v-if="trend"
        :class="[
          'text-xs font-medium',
          trendUp ? 'text-green-600 dark:text-green-400' : 'text-gray-600 dark:text-gray-400',
        ]"
      >
        {{ trend }}
      </span>
    </div>
    <h3 class="text-sm text-gray-600 dark:text-gray-400 mb-1">{{ title }}</h3>
    <p class="text-2xl font-bold text-primary dark:text-gray-100">{{ value }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import {
  ShoppingBagIcon,
  CurrencyDollarIcon,
  TruckIcon,
  StarIcon,
  CubeIcon,
} from "@heroicons/vue/24/outline";

interface Props {
  title: string;
  value: string | number;
  icon: string;
  trend?: string;
  trendUp?: boolean;
  change?: number;
}

const props = defineProps<Props>();

const iconComponent = computed(() => {
  const icons: Record<string, any> = {
    ShoppingBagIcon,
    CurrencyDollarIcon,
    TruckIcon,
    StarIcon,
    CubeIcon,
  };
  return icons[props.icon] || ShoppingBagIcon;
});

const iconBgColor = computed(() => {
  return "bg-accent/10";
});

const iconColor = computed(() => {
  return "text-accent";
});
</script>

