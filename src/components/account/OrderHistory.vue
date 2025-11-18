<template>
  <div class="space-y-8">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-light text-primary dark:text-gray-100 mb-2">
          Order History
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          View all your past orders and reorder your favorites.
        </p>
      </div>
      <div class="flex gap-3">
        <select
          v-model="selectedFilter"
          class="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="all">All Orders</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
          <option value="refunded">Refunded</option>
        </select>
      </div>
    </div>

    <!-- Orders List -->
    <div v-if="filteredOrders.length > 0" class="space-y-4">
      <OrderHistoryCard
        v-for="order in filteredOrders"
        :key="order.id"
        :order="order"
        @view-details="handleViewDetails"
        @reorder="handleReorder"
        @rate-product="handleRateProduct"
      />
    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-20">
      <ClockIcon class="w-24 h-24 mx-auto text-gray-300 dark:text-gray-700 mb-6" />
      <h2 class="text-2xl font-light text-primary dark:text-gray-100 mb-4">
        No Orders Found
      </h2>
      <p class="text-gray-600 dark:text-gray-400 mb-8">
        You haven't placed any orders yet.
      </p>
      <router-link
        to="/"
        class="inline-block bg-primary dark:bg-gray-800 text-light dark:text-gray-100 px-8 py-3 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
      >
        Start Shopping
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useQuery } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import { ClockIcon } from "@heroicons/vue/24/outline";
import OrderHistoryCard from "@/components/account/OrderHistoryCard.vue";
import { useAuthStore } from "@/stores/auth";
import { useModalStore } from "@/stores/modal";

const authStore = useAuthStore();
const modalStore = useModalStore();

const selectedFilter = ref("all");

// GraphQL Query for User Orders
const MY_ORDERS_QUERY = gql`
  query MyOrders($status: OrderStatus, $limit: Int, $offset: Int) {
    myOrders(status: $status, limit: $limit, offset: $offset) {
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

// Fetch user orders
const { result: ordersResult, refetch: _refetchOrders } = useQuery(
  MY_ORDERS_QUERY,
  () => ({
    status: selectedFilter.value !== "all" ? selectedFilter.value.toUpperCase() : null,
    limit: 100,
    offset: 0,
  }),
  {
    enabled: computed(() => !!authStore.isAuthenticated),
    fetchPolicy: "cache-and-network",
  }
);

// Transform GraphQL orders to component format
const allOrders = computed(() => {
  if (!ordersResult.value?.myOrders) return [];
  
  return ordersResult.value.myOrders.map((order: any) => ({
    id: order.orderNumber || order.id,
    orderId: order.id,
    date: order.createdAt,
    total: order.total,
    status: order.status === "DELIVERED" ? "Delivered" : 
            order.status === "CANCELLED" ? "Cancelled" : 
            order.status === "PENDING" ? "Pending" :
            order.status === "PROCESSING" ? "Processing" :
            order.status === "SHIPPED" ? "Shipped" : "Pending",
    items: order.items?.length || 0,
    itemsList: order.items?.map((item: any) => ({
      id: item.product?.id,
      name: item.product?.name || "Unknown Product",
      quantity: item.quantity,
      image: item.product?.images?.[0],
    })) || [],
    rawOrder: order, // Keep full order for rate product
  }));
});

const filteredOrders = computed(() => {
  if (selectedFilter.value === "all") {
    return allOrders.value;
  }
  return allOrders.value.filter(
    (order: { status: string }) => order.status.toLowerCase() === selectedFilter.value
  );
});

const handleViewDetails = (orderId: string) => {
  // Find the order in the list
  const order = allOrders.value.find((o: { id: string }) => o.id === orderId);
  if (order) {
    // Get the full order from the GraphQL result
    const fullOrder = ordersResult.value?.myOrders?.find((o: any) => 
      (o.orderNumber || o.id) === orderId
    );
    if (fullOrder) {
      // Open order details modal
      modalStore.openOrderDetails(fullOrder);
    }
  }
};

const handleReorder = (_orderId: string) => {
  // TODO: Add items from order to cart
};

const handleRateProduct = (orderId: string, productId: string) => {
  const order = ordersResult.value?.myOrders?.find((o: any) => 
    (o.orderNumber || o.id) === orderId
  );
  
  if (order) {
    const item = order.items?.find((item: any) => item.product?.id === productId);
    if (item) {
      modalStore.openRateProduct(
        productId,
        item.product?.name || "Product",
        order.id,
        order.orderNumber || order.id,
        item.product?.images?.[0]
      );
    }
  }
};

onMounted(() => {
  // Ensure auth store is loaded
  authStore.loadFromLocalStorage();
});
</script>

