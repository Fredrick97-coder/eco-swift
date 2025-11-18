<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 flex gap-6">
    <!-- Product Image -->
    <div class="w-24 h-24 flex-shrink-0 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
      <img
        :src="item.image"
        :alt="item.name"
        class="w-full h-full object-cover"
      />
    </div>

    <!-- Product Info -->
    <div class="flex-1 min-w-0">
      <div class="flex justify-between items-start mb-2">
        <div class="flex-1">
          <h3 class="text-lg font-medium text-primary dark:text-gray-100 mb-1">
            {{ item.name }}
          </h3>
          <div class="flex gap-4 text-sm text-gray-600 dark:text-gray-400">
            <span v-if="item.size">Size: {{ item.size }}</span>
            <span v-if="item.color" class="flex items-center gap-2">
              Color:
              <span
                class="w-4 h-4 rounded-full border border-gray-300 dark:border-gray-600"
                :style="{ backgroundColor: item.color }"
              ></span>
            </span>
          </div>
        </div>
        <button
          @click="$emit('remove-item', item.id)"
          class="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0 ml-4"
          aria-label="Remove item"
        >
          <XMarkIcon class="w-5 h-5" />
        </button>
      </div>

      <div class="flex items-center justify-between mt-4">
        <!-- Quantity Selector -->
        <div class="flex items-center gap-3">
          <button
            @click="decreaseQuantity"
            class="w-8 h-8 flex items-center justify-center border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <MinusIcon class="w-4 h-4" />
          </button>
          <input
            :value="item.quantity"
            @input="handleQuantityChange"
            type="number"
            min="1"
            class="w-16 text-center border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 py-1 focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            @click="increaseQuantity"
            class="w-8 h-8 flex items-center justify-center border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <PlusIcon class="w-4 h-4" />
          </button>
        </div>

        <!-- Price -->
        <div class="text-right">
          <div class="text-xl font-medium text-primary dark:text-gray-100">
            ${{ (item.price * item.quantity).toFixed(2) }}
          </div>
          <div class="text-sm text-gray-500 dark:text-gray-400">
            ${{ item.price.toFixed(2) }} each
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { MinusIcon, PlusIcon, XMarkIcon } from "@heroicons/vue/24/outline";

interface Props {
  item: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    size?: string;
    color?: string;
    image: string;
  };
}

const props = defineProps<Props>();
const emit = defineEmits<{
  "update-quantity": [itemId: string, quantity: number];
  "remove-item": [itemId: string];
}>();

const decreaseQuantity = () => {
  if (props.item.quantity > 1) {
    emit("update-quantity", props.item.id, props.item.quantity - 1);
  }
};

const increaseQuantity = () => {
  emit("update-quantity", props.item.id, props.item.quantity + 1);
};

const handleQuantityChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const quantity = parseInt(target.value) || 1;
  emit("update-quantity", props.item.id, quantity);
};
</script>

