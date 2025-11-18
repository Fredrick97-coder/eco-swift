<template>
  <div class="relative">
    <button
      @click="isOpen = !isOpen"
      class="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-primary dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
    >
      <span class="text-sm font-medium">{{ currencyStore.currentCurrency.symbol }}</span>
      <span class="text-xs">{{ currencyStore.selectedCurrency }}</span>
      <svg
        class="w-4 h-4 transition-transform"
        :class="{ 'rotate-180': isOpen }"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </button>

    <Transition
      enter-active-class="transition ease-out duration-100"
      enter-from-class="transform opacity-0 scale-95"
      enter-to-class="transform opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75"
      leave-from-class="transform opacity-100 scale-100"
      leave-to-class="transform opacity-0 scale-95"
    >
      <div
        v-if="isOpen"
        class="absolute right-0 mt-2 w-48 rounded-lg shadow-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 z-50"
      >
        <div class="py-1">
          <button
            v-for="currency in currencyStore.availableCurrencies"
            :key="currency.code"
            @click="selectCurrency(currency.code)"
            :class="[
              'w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors',
              currencyStore.selectedCurrency === currency.code
                ? 'bg-accent/10 text-accent font-medium'
                : 'text-primary dark:text-gray-100'
            ]"
          >
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="font-medium">{{ currency.symbol }}</span>
                <span>{{ currency.code }}</span>
              </div>
              <span class="text-xs text-gray-500 dark:text-gray-400">{{ currency.name }}</span>
            </div>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { useCurrencyStore, type Currency } from "@/stores/currency";

const currencyStore = useCurrencyStore();
const isOpen = ref(false);

const selectCurrency = (currency: Currency) => {
  currencyStore.setCurrency(currency);
  isOpen.value = false;
};

// Close dropdown when clicking outside
const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement;
  if (!target.closest('.relative')) {
    isOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
  currencyStore.loadFromLocalStorage();
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

