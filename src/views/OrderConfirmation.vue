<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 pt-20">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="text-center mb-12">
        <div class="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircleIcon class="w-12 h-12 text-accent" />
        </div>
        <h1 class="text-4xl font-light text-primary dark:text-gray-100 mb-4">
          Order Confirmed!
        </h1>
        <p class="text-lg text-gray-600 dark:text-gray-400">
          Thank you for your purchase. Your order has been received and is being processed.
        </p>
      </div>

      <!-- Order Details -->
      <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 mb-8">
        <h2 class="text-2xl font-light text-primary dark:text-gray-100 mb-6">
          Order Details
        </h2>
        
        <div v-if="loading" class="text-center py-8">
          <p class="text-gray-600 dark:text-gray-400">Loading order details...</p>
        </div>
        
        <div v-else-if="error" class="text-center py-8">
          <p class="text-red-600 dark:text-red-400">{{ error }}</p>
        </div>
        
        <div v-else-if="order" class="space-y-6">
          <!-- Order Summary -->
          <div class="space-y-4">
            <div class="flex justify-between">
              <span class="text-gray-600 dark:text-gray-400">Order Number</span>
              <span class="font-medium text-primary dark:text-gray-100">#{{ order.orderNumber }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600 dark:text-gray-400">Order Date</span>
              <span class="font-medium text-primary dark:text-gray-100">{{ formatDate(order.createdAt) }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600 dark:text-gray-400">Order Status</span>
              <span :class="getStatusClass(order.status)" class="px-3 py-1 rounded-full text-xs font-medium">
                {{ formatStatus(order.status) }}
              </span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600 dark:text-gray-400">Total Amount</span>
              <span class="font-medium text-primary dark:text-gray-100">${{ order.total.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600 dark:text-gray-400">Payment Method</span>
              <span class="font-medium text-primary dark:text-gray-100">Credit Card</span>
            </div>
          </div>

          <!-- Order Items -->
          <div class="border-t border-gray-300 dark:border-gray-700 pt-6 mt-6">
            <h3 class="text-lg font-medium text-primary dark:text-gray-100 mb-4">Order Items</h3>
            <div class="space-y-4">
              <div
                v-for="item in order.items"
                :key="item.id"
                class="flex gap-4"
              >
                <div class="w-20 h-20 flex-shrink-0 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                  <img
                    v-if="item.product?.images && item.product.images.length > 0"
                    :src="item.product.images[0]"
                    :alt="item.product.name"
                    class="w-full h-full object-cover"
                  />
                  <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <h4 class="text-sm font-medium text-primary dark:text-gray-100 truncate">
                    {{ item.product?.name || "Unknown Product" }}
                  </h4>
                  <p class="text-xs text-gray-600 dark:text-gray-400">
                    Quantity: {{ item.quantity }}
                    <span v-if="item.size" class="ml-2">• Size: {{ item.size }}</span>
                    <span v-if="item.color" class="ml-2">• Color: {{ item.color }}</span>
                  </p>
                  <p class="text-sm font-medium text-primary dark:text-gray-100 mt-1">
                    ${{ (item.price * item.quantity).toFixed(2) }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Shipping Address -->
          <div class="border-t border-gray-300 dark:border-gray-700 pt-6 mt-6">
            <h3 class="text-lg font-medium text-primary dark:text-gray-100 mb-4">Shipping Address</h3>
            <div class="text-gray-600 dark:text-gray-400">
              <p>{{ order.shippingAddress.street }}</p>
              <p>{{ order.shippingAddress.city }}, {{ order.shippingAddress.state }} {{ order.shippingAddress.zipCode }}</p>
              <p>{{ order.shippingAddress.country }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- What's Next -->
      <div class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-8 mb-8">
        <h2 class="text-2xl font-light text-primary dark:text-gray-100 mb-6">
          What's Next?
        </h2>
        <div class="space-y-4">
          <div class="flex gap-4">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                <span class="text-accent font-bold">1</span>
              </div>
            </div>
            <div>
              <h3 class="font-medium text-primary dark:text-gray-100 mb-1">
                Order Confirmation Email
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                You'll receive an email confirmation shortly with your order details.
              </p>
            </div>
          </div>
          <div class="flex gap-4">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                <span class="text-accent font-bold">2</span>
              </div>
            </div>
            <div>
              <h3 class="font-medium text-primary dark:text-gray-100 mb-1">
                Processing
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                We'll prepare your order for shipment within 1-2 business days.
              </p>
            </div>
          </div>
          <div class="flex gap-4">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                <span class="text-accent font-bold">3</span>
              </div>
            </div>
            <div>
              <h3 class="font-medium text-primary dark:text-gray-100 mb-1">
                Shipping Notification
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                You'll receive a tracking number once your order ships.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-4">
        <router-link
          to="/"
          class="flex-1 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 py-4 px-6 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors text-center"
        >
          Continue Shopping
        </router-link>
        <button
          @click="handleViewOrder"
          class="flex-1 border border-gray-300 dark:border-gray-700 text-primary dark:text-gray-100 py-4 px-6 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          View Order Details
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useQuery } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import { CheckCircleIcon } from "@heroicons/vue/24/outline";

const route = useRoute();
const router = useRouter();

const loading = ref(false);
const error = ref("");

// GraphQL Query for Order
const ORDER_QUERY = gql`
  query Order($id: ID!) {
    order(id: $id) {
      id
      orderNumber
      customer {
        id
        name
        email
      }
      items {
        id
        product {
          id
          name
          price
          images
          colors {
            name
            value
          }
          vendor {
            id
            name
          }
        }
        quantity
        price
        size
        color
      }
      total
      status
      shippingAddress {
        street
        city
        state
        zipCode
        country
      }
      createdAt
      updatedAt
    }
  }
`;

// Get orderId from query parameter
const orderId = computed(() => route.query.orderId as string);

// Fetch order data
const { result: orderResult, loading: queryLoading } = useQuery(
  ORDER_QUERY,
  () => ({
    id: orderId.value,
  }),
  {
    enabled: computed(() => !!orderId.value),
    fetchPolicy: "cache-and-network",
  }
);

const order = computed(() => orderResult.value?.order);

// Watch for loading and error states
watch(queryLoading, (isLoading) => {
  loading.value = isLoading;
});

watch(orderResult, (result) => {
  if (result && !result.order && orderId.value) {
    error.value = "Order not found";
  }
});

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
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
  const classes: Record<string, string> = {
    PENDING: "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300",
    PROCESSING: "bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300",
    SHIPPED: "bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-300",
    DELIVERED: "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300",
    CANCELLED: "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300",
  };
  return classes[status] || classes.PENDING;
};

const handleViewOrder = () => {
  if (order.value) {
    router.push(`/account?tab=history`);
  }
};

onMounted(() => {
  // If no orderId in query, redirect to home
  if (!orderId.value) {
    router.push("/");
  }
});
</script>

