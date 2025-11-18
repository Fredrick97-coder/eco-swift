<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-light text-primary dark:text-gray-100">
          Orders Management
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mt-1">
          View and manage customer orders
        </p>
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
      <div class="flex flex-wrap items-center gap-4">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search by order ID or customer..."
          class="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <select
          v-model="statusFilter"
          class="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <select
          v-model="dateFilter"
          class="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="all">All Time</option>
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>
      </div>
    </div>

    <!-- Orders Table -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 dark:bg-gray-900">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Order ID
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Customer
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Date
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Items
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Total
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Status
              </th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
            <tr
              v-for="order in filteredOrders"
              :key="order.id"
              class="hover:bg-gray-50 dark:hover:bg-gray-700/50"
            >
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="font-medium text-primary dark:text-gray-100">
                  {{ order.id }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-gray-900 dark:text-gray-100">
                  {{ order.customer }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                {{ formatDate(order.date) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                {{ order.items }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="font-medium text-primary dark:text-gray-100">
                  ${{ order.total.toFixed(2) }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <select
                  :value="order.status"
                  @change="handleStatusChange(order.id, $event)"
                  :class="[
                    'px-3 py-1 rounded-full text-xs font-medium border-0 focus:ring-2 focus:ring-accent',
                    getStatusClass(order.status),
                  ]"
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button
                  @click="handleViewOrder(order.id)"
                  class="text-accent hover:text-accent/80 mr-4"
                >
                  View
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Empty State -->
    <div
      v-if="filteredOrders.length === 0"
      class="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
    >
      <ShoppingBagIcon class="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
      <p class="text-gray-600 dark:text-gray-400">
        No orders found
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useQuery, useMutation } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import { ShoppingBagIcon } from "@heroicons/vue/24/outline";
import { useToastStore } from "@/stores/toast";
import { useModalStore } from "@/stores/modal";
import { useAuthStore } from "@/stores/auth";
import { useOrderSubscriptions } from "@/composables/useOrderSubscriptions";

const toastStore = useToastStore();
const modalStore = useModalStore();
const authStore = useAuthStore();

const searchQuery = ref("");
const statusFilter = ref("all");
const dateFilter = ref("all");

// GraphQL Query for Vendor Orders
const ORDERS_QUERY = gql`
  query Orders($vendorId: ID, $status: OrderStatus, $limit: Int, $offset: Int) {
    orders(vendorId: $vendorId, status: $status, limit: $limit, offset: $offset) {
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

// GraphQL Mutation for updating order status
const UPDATE_ORDER_STATUS_MUTATION = gql`
  mutation UpdateOrderStatus($id: ID!, $status: OrderStatus!) {
    updateOrderStatus(id: $id, status: $status) {
      id
      orderNumber
      status
      updatedAt
    }
  }
`;

// Fetch orders for the authenticated vendor
const { result: ordersResult, refetch: refetchOrders } = useQuery(
  ORDERS_QUERY,
  () => ({
    vendorId: authStore.user?.id,
    status: statusFilter.value !== "all" ? statusFilter.value.toUpperCase() : null,
    limit: 100,
    offset: 0,
  }),
  {
    enabled: computed(() => !!authStore.user?.id),
    fetchPolicy: "cache-and-network",
  }
);

const { mutate: updateOrderStatus } = useMutation(UPDATE_ORDER_STATUS_MUTATION);

// Transform GraphQL orders to component format
const orders = computed(() => {
  if (!ordersResult.value?.orders) return [];
  
  return ordersResult.value.orders.map((order: any) => ({
    id: order.id,
    orderNumber: order.orderNumber,
    customer: order.customer?.name || "Unknown",
    date: order.createdAt,
    items: order.items?.length || 0,
    total: order.total,
    status: order.status?.toLowerCase() || "pending",
    fullOrder: order, // Keep full order for modal
  }));
});


const filteredOrders = computed(() => {
  let filtered = [...orders.value];

  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(
      (o) =>
        o.id.toLowerCase().includes(query) ||
        o.customer.toLowerCase().includes(query)
    );
  }

  // Status filter
  if (statusFilter.value !== "all") {
    filtered = filtered.filter((o) => o.status === statusFilter.value);
  }

  // Date filter
  if (dateFilter.value !== "all") {
    const now = new Date();
    filtered = filtered.filter((o) => {
      const orderDate = new Date(o.date);
      switch (dateFilter.value) {
        case "today":
          return orderDate.toDateString() === now.toDateString();
        case "week":
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          return orderDate >= weekAgo;
        case "month":
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          return orderDate >= monthAgo;
        default:
          return true;
      }
    });
  }

  return filtered;
});

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getStatusClass = (status: string) => {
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
  return classes[status] || classes.pending;
};

const handleStatusChange = async (orderId: string, event: Event) => {
  const target = event.target as HTMLSelectElement;
  const newStatus = target.value.toUpperCase();
  
  try {
    await updateOrderStatus({
      id: orderId,
      status: newStatus,
    });
    
    toastStore.success(`Order status updated to ${target.value}`);
    refetchOrders();
  } catch (error: any) {
    toastStore.error(error.message || "Failed to update order status");
    // Revert the select value
    const order = orders.value.find((o: { id: string; status: string }) => o.id === orderId);
    if (order) {
      target.value = order.status;
    }
  }
};

const handleViewOrder = (orderId: string) => {
  const order = orders.value.find((o: { id: string }) => o.id === orderId);
  if (order && order.fullOrder) {
    modalStore.openOrderDetails(order.fullOrder);
  }
};

// Set up real-time subscriptions for orders
useOrderSubscriptions(
  (order) => {
    // New order received - refetch orders
    toastStore.success(`New order: ${order.orderNumber}`);
    refetchOrders();
  },
  (update) => {
    // Order status changed - refetch orders
    toastStore.info(`Order ${update.orderNumber} status changed to ${update.newStatus}`);
    refetchOrders();
  }
);

onMounted(() => {
  // Ensure auth store is loaded
  authStore.loadFromLocalStorage();
});
</script>

