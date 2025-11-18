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
          class="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden transform transition-all"
          @click.stop
        >
          <!-- Close Button -->
          <button
            @click="close"
            class="absolute top-4 right-4 z-10 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <XMarkIcon class="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </button>

          <div v-if="product" class="grid md:grid-cols-2 gap-8 p-8 overflow-y-auto max-h-[90vh]">
            <!-- Product Image -->
            <div class="relative">
              <div class="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                <img
                  :src="product.images?.[0] || 'https://via.placeholder.com/400'"
                  :alt="product.name"
                  class="w-full h-full object-cover"
                />
              </div>
              <button
                @click="handleWishlist"
                class="absolute top-4 right-4 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <HeartIcon
                  :class="isWishlisted ? 'fill-red-500 text-red-500' : ''"
                  class="w-6 h-6 text-gray-600 dark:text-gray-400"
                />
              </button>
            </div>

            <!-- Product Info -->
            <div class="flex flex-col">
              <h2 class="text-3xl font-light text-primary dark:text-gray-100 mb-4">
                {{ product.name }}
              </h2>
              <div class="flex items-baseline gap-4 mb-6">
                <span class="text-3xl font-bold text-primary dark:text-gray-100">
                  {{ formatPrice(product.price, product.currency as Currency | undefined) }}
                </span>
                <span
                  v-if="product.originalPrice"
                  class="text-xl text-gray-400 line-through"
                >
                  {{ formatPrice(product.originalPrice, product.currency as Currency | undefined) }}
                </span>
              </div>
              <p class="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                {{ product.description }}
              </p>

              <!-- Size Selector -->
              <div v-if="availableSizes.length > 0" class="mb-6">
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  {{ sizeLabel }}
                </label>
                <div class="flex flex-wrap gap-3">
                  <button
                    v-for="size in availableSizes"
                    :key="size"
                    @click="selectedSize = size"
                    :class="[
                      'px-4 py-2 border-2 rounded-lg font-medium transition-all',
                      selectedSize === size
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-400',
                    ]"
                  >
                    {{ size }}
                  </button>
                </div>
              </div>

              <!-- Quantity -->
              <div class="mb-6">
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Quantity
                </label>
                <div class="flex items-center gap-4">
                  <button
                    @click="decreaseQuantity"
                    class="w-10 h-10 flex items-center justify-center border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <MinusIcon class="w-5 h-5" />
                  </button>
                  <input
                    v-model.number="quantity"
                    type="number"
                    min="1"
                    class="w-20 text-center border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 py-2"
                  />
                  <button
                    @click="increaseQuantity"
                    class="w-10 h-10 flex items-center justify-center border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <PlusIcon class="w-5 h-5" />
                  </button>
                </div>
              </div>

              <!-- Actions -->
              <div class="flex gap-4 mt-auto">
                <button
                  @click="handleAddToCart"
                  class="flex-1 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 py-4 px-6 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
                >
                  Add to Cart
                </button>
                <button
                  @click="handleViewDetails"
                  class="flex-1 border border-gray-300 dark:border-gray-700 text-primary dark:text-gray-100 py-4 px-6 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useWishlistStore } from "@/stores/wishlist";
import { formatPrice } from "@/utils/price";
import { getSizeLabel } from "@/utils/sizeLabel";
import type { Currency } from "@/stores/currency";
import {
  XMarkIcon,
  HeartIcon,
  MinusIcon,
  PlusIcon,
} from "@heroicons/vue/24/outline";

interface Props {
  isOpen: boolean;
  product: {
    id: number | string;
    name: string;
    price: number;
    originalPrice?: number;
    currency?: string;
    description?: string;
    images?: string[];
    sizes?: string[];
    category?: {
      name?: string;
      slug?: string;
    };
  } | null;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  close: [];
  "add-to-cart": [productId: number | string, quantity: number, size: string];
  wishlist: [productId: number | string];
  "view-details": [productId: number | string];
}>();

const wishlistStore = useWishlistStore();
const selectedSize = ref<string>("");
const quantity = ref(1);

// Get available sizes from product or use default
const availableSizes = computed(() => {
  if (props.product?.sizes && props.product.sizes.length > 0) {
    return props.product.sizes;
  }
  // Default sizes if none provided
  return ["XS", "S", "M", "L", "XL", "XXL"];
});

// Set default selected size when product changes
watch(
  () => props.product,
  (newProduct) => {
    if (newProduct && availableSizes.value.length > 0) {
      selectedSize.value = availableSizes.value[0];
    }
  },
  { immediate: true }
);

// Get size label based on product category and name
const sizeLabel = computed(() => {
  if (!props.product) return "Size";
  return getSizeLabel(
    props.product.category?.name,
    props.product.category?.slug,
    props.product.name,
    availableSizes.value
  );
});

const isWishlisted = computed(() => {
  return props.product ? wishlistStore.isInWishlist(props.product.id) : false;
});

const decreaseQuantity = () => {
  if (quantity.value > 1) quantity.value--;
};

const increaseQuantity = () => {
  quantity.value++;
};

const handleAddToCart = () => {
  if (props.product) {
    // Use selected size or first available size
    const size = selectedSize.value || (availableSizes.value.length > 0 ? availableSizes.value[0] : "");
    emit("add-to-cart", props.product.id, quantity.value, size);
    close();
  }
};

const handleWishlist = () => {
  if (props.product) {
    wishlistStore.toggleItem({
      id: props.product.id,
      name: props.product.name,
      price: props.product.price,
      image: props.product.images?.[0] || "",
    });
    emit("wishlist", props.product.id);
  }
};

const handleViewDetails = () => {
  if (props.product) {
    // Emit the event first, then close
    emit("view-details", props.product.id);
    // Don't call close() here - let the parent handle closing after navigation
  }
};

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

