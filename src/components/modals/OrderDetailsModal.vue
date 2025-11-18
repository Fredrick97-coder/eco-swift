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
          class="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden transform transition-all"
          @click.stop
        >
          <!-- Close Button -->
          <button
            @click="close"
            class="absolute top-4 right-4 z-10 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <XMarkIcon class="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </button>

          <div class="p-8 overflow-y-auto max-h-[90vh]">
            <h2 class="text-2xl font-light text-primary dark:text-gray-100 mb-6">
              Order Details
            </h2>

            <div v-if="order" class="space-y-6">
              <!-- Order Info -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                  <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">Order Number</p>
                  <p class="font-medium text-primary dark:text-gray-100">{{ order.orderNumber || order.id }}</p>
                </div>
                <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                  <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">Date</p>
                  <p class="font-medium text-primary dark:text-gray-100">
                    {{ formatDate(order.createdAt || order.date) }}
                  </p>
                </div>
                <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                  <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">Customer</p>
                  <p class="font-medium text-primary dark:text-gray-100">
                    {{ getCustomerName(order.customer) }}
                  </p>
                  <p v-if="getCustomerEmail(order.customer)" class="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {{ getCustomerEmail(order.customer) }}
                  </p>
                </div>
                <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                  <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">Status</p>
                  <span
                    :class="[
                      'inline-block px-3 py-1 rounded-full text-xs font-medium',
                      getStatusClass(order.status),
                    ]"
                  >
                    {{ formatStatus(order.status) }}
                  </span>
                </div>
              </div>

              <!-- Order Items -->
              <div>
                <h3 class="text-lg font-medium text-primary dark:text-gray-100 mb-4">
                  Order Items
                </h3>
                <div class="space-y-3">
                  <div
                    v-for="(item, index) in orderItems"
                    :key="index"
                    class="flex items-center gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                  >
                    <div class="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden flex items-center justify-center flex-shrink-0">
                      <img
                        v-if="item.image"
                        :src="item.image"
                        :alt="item.name"
                        class="w-full h-full object-cover"
                      />
                      <CubeIcon v-else class="w-8 h-8 text-gray-400" />
                    </div>
                    <div class="flex-1">
                      <p class="font-medium text-primary dark:text-gray-100">
                        {{ item.name }}
                      </p>
                      <p class="text-sm text-gray-600 dark:text-gray-400">
                        Quantity: {{ item.quantity }}
                        <span v-if="item.size"> • Size: {{ item.size }}</span>
                        <span v-if="item.color"> • Color: {{ item.color }}</span>
                      </p>
                      <button
                        v-if="order.status === 'DELIVERED' && item.productId"
                        @click="handleRateProduct(item.productId, item.name, item.image)"
                        class="mt-2 text-xs text-accent hover:text-accent/80 font-medium"
                      >
                        Rate this product
                      </button>
                    </div>
                    <p class="font-medium text-primary dark:text-gray-100">
                      ${{ (item.price * item.quantity).toFixed(2) }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- Shipping Address -->
              <div v-if="order.shippingAddress" class="border-t border-gray-200 dark:border-gray-700 pt-6">
                <h3 class="text-lg font-medium text-primary dark:text-gray-100 mb-4">
                  Shipping Address
                </h3>
                <div class="text-gray-600 dark:text-gray-400">
                  <p>{{ order.shippingAddress.street }}</p>
                  <p>{{ order.shippingAddress.city }}, {{ order.shippingAddress.state }} {{ order.shippingAddress.zipCode }}</p>
                  <p>{{ order.shippingAddress.country }}</p>
                </div>
              </div>

              <!-- Order Summary -->
              <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                <div class="space-y-2">
                  <div class="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Subtotal</span>
                    <span>${{ order.total.toFixed(2) }}</span>
                  </div>
                  <div class="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div class="flex justify-between text-lg font-bold text-primary dark:text-gray-100 pt-2 border-t border-gray-200 dark:border-gray-700">
                    <span>Total</span>
                    <span>${{ order.total.toFixed(2) }}</span>
                  </div>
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
import { computed } from "vue";
import { XMarkIcon, CubeIcon } from "@heroicons/vue/24/outline";
import { useModalStore } from "@/stores/modal";

interface Props {
  isOpen: boolean;
  order: any;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  close: [];
}>();

const modalStore = useModalStore();

const handleRateProduct = (productId: string, productName: string, productImage?: string) => {
  if (props.order) {
    modalStore.openRateProduct(
      productId,
      productName,
      props.order.id,
      props.order.orderNumber || props.order.id,
      productImage
    );
  }
};

const orderItems = computed(() => {
  if (!props.order || !props.order.items) return [];
  
  return props.order.items.map((item: any) => {
    // Find color name from product colors if color value is provided
    let colorName = item.color;
    if (item.color && item.product?.colors && Array.isArray(item.product.colors)) {
      // Normalize color values for comparison (case-insensitive, remove # if present)
      const itemColorValue = String(item.color).toLowerCase().replace(/^#/, '');
      const colorObj = item.product.colors.find((c: any) => {
        const colorValue = String(c.value || '').toLowerCase().replace(/^#/, '');
        return colorValue === itemColorValue;
      });
      if (colorObj && colorObj.name) {
        colorName = colorObj.name;
      }
    }
    
    return {
      name: item.product?.name || "Unknown Product",
      productId: item.product?.id,
      quantity: item.quantity,
      price: item.price,
      size: item.size || undefined,
      color: colorName || undefined,
      image: item.product?.images?.[0] || undefined,
    };
  });
});

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

const formatStatus = (status: string) => {
  const statusMap: Record<string, string> = {
    PENDING: "Pending",
    PROCESSING: "Processing",
    SHIPPED: "Shipped",
    DELIVERED: "Delivered",
    CANCELLED: "Cancelled",
  };
  return statusMap[status] || status;
};

const getStatusClass = (status: string) => {
  const normalizedStatus = (status || "").toLowerCase();
  const classes: Record<string, string> = {
    pending:
      "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300",
    processing:
      "bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300",
    shipped:
      "bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-300",
    delivered:
      "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300",
    cancelled:
      "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300",
  };
  return classes[normalizedStatus] || classes.pending;
};

const getCustomerName = (customer: any) => {
  if (!customer) return "Unknown";
  if (typeof customer === "string") return customer;
  return customer.name || "Unknown";
};

const getCustomerEmail = (customer: any) => {
  if (!customer || typeof customer === "string") return null;
  return customer.email || null;
};

const close = () => {
  emit("close");
  modalStore.closeOrderDetails();
};
</script>

