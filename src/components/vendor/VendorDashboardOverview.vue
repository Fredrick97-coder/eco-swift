<template>
  <div class="space-y-6">
    <!-- Stats Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Revenue"
        :value="`$${stats.totalRevenue.toFixed(2)}`"
        icon="CurrencyDollarIcon"
        trend="+12.5%"
        trendUp
      />
      <StatCard
        title="Total Orders"
        :value="stats.totalOrders.toString()"
        icon="ShoppingBagIcon"
        trend="+8.2%"
        trendUp
      />
      <StatCard
        title="Active Products"
        :value="stats.activeProducts.toString()"
        icon="CubeIcon"
        trend="+3"
        trendUp
      />
      <StatCard
        title="Avg. Rating"
        :value="stats.averageRating.toFixed(1)"
        icon="StarIcon"
        trend="+0.3"
        trendUp
      />
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Revenue Chart -->
      <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
          Revenue Overview
        </h3>
        <RevenueChart :data="revenueData" />
      </div>

      <!-- Orders Chart -->
      <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
          Orders Status
        </h3>
        <OrderStatusChart :data="orderStatusData" />
      </div>
    </div>

    <!-- Recent Orders -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <div class="flex items-center justify-between mb-6">
        <h3 class="text-xl font-light text-primary dark:text-gray-100">
          Recent Orders
        </h3>
        <button
          @click="$emit('change-tab', 'orders')"
          class="text-accent hover:text-accent/80 text-sm font-medium"
        >
          View All
        </button>
      </div>
      <RecentOrdersList :orders="recentOrders" />
    </div>

    <!-- Quick Actions -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
        Quick Actions
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          @click="$emit('change-tab', 'products')"
          class="flex items-center gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-accent hover:bg-accent/5 transition-all text-left"
        >
          <PlusCircleIcon class="w-6 h-6 text-accent" />
          <span class="font-medium text-primary dark:text-gray-100">Add Product</span>
        </button>
        <button
          @click="$emit('change-tab', 'orders')"
          class="flex items-center gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-accent hover:bg-accent/5 transition-all text-left"
        >
          <ShoppingBagIcon class="w-6 h-6 text-accent" />
          <span class="font-medium text-primary dark:text-gray-100">View Orders</span>
        </button>
        <button
          @click="$emit('change-tab', 'analytics')"
          class="flex items-center gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-accent hover:bg-accent/5 transition-all text-left"
        >
          <ChartBarIcon class="w-6 h-6 text-accent" />
          <span class="font-medium text-primary dark:text-gray-100">View Analytics</span>
        </button>
        <button
          @click="$emit('change-tab', 'settings')"
          class="flex items-center gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-accent hover:bg-accent/5 transition-all text-left"
        >
          <Cog6ToothIcon class="w-6 h-6 text-accent" />
          <span class="font-medium text-primary dark:text-gray-100">Settings</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useQuery } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import {
  ShoppingBagIcon,
  PlusCircleIcon,
  ChartBarIcon,
  Cog6ToothIcon,
} from "@heroicons/vue/24/outline";
import StatCard from "@/components/account/StatCard.vue";
import RevenueChart from "@/components/vendor/RevenueChart.vue";
import OrderStatusChart from "@/components/account/OrderStatusChart.vue";
import RecentOrdersList from "@/components/vendor/RecentOrdersList.vue";
import { useAuthStore } from "@/stores/auth";

defineEmits<{
  "change-tab": [tab: string];
}>();

const authStore = useAuthStore();

// GraphQL Queries
const VENDOR_ORDERS_QUERY = gql`
  query VendorOrders($vendorId: ID!) {
    orders(vendorId: $vendorId, limit: 1000) {
      id
      orderNumber
      total
      status
      customer {
        id
        name
        email
      }
      items {
        id
        quantity
      }
      createdAt
    }
  }
`;

const VENDOR_PRODUCTS_QUERY = gql`
  query VendorProducts($vendorId: ID!) {
    products(vendorId: $vendorId, limit: 1000) {
      id
      stock
      rating
    }
  }
`;

const vendorId = computed(() => authStore.user?.id || null);

const { result: ordersResult } = useQuery(
  VENDOR_ORDERS_QUERY,
  () => ({ vendorId: vendorId.value }),
  {
    enabled: computed(() => !!vendorId.value),
    fetchPolicy: "cache-and-network",
  }
);

const { result: productsResult } = useQuery(
  VENDOR_PRODUCTS_QUERY,
  () => ({ vendorId: vendorId.value }),
  {
    enabled: computed(() => !!vendorId.value),
    fetchPolicy: "cache-and-network",
  }
);

const orders = computed(() => ordersResult.value?.orders || []);
const products = computed(() => productsResult.value?.products || []);

const stats = computed(() => {
  const totalRevenue = orders.value.reduce((sum: number, order: any) => sum + (order.total || 0), 0);
  const totalOrders = orders.value.length;
  const activeProducts = products.value.filter((p: any) => (p.stock || 0) > 0).length;
  const ratings = products.value.filter((p: any) => p.rating).map((p: any) => p.rating);
  const averageRating = ratings.length > 0
    ? ratings.reduce((sum: number, r: number) => sum + r, 0) / ratings.length
    : 0;

  return {
    totalRevenue,
    totalOrders,
    activeProducts,
    averageRating,
  };
});

const revenueData = computed(() => {
  const monthlyRevenue: Record<string, number> = {};
  
  orders.value.forEach((order: any) => {
    const date = new Date(order.createdAt);
    const monthKey = date.toLocaleDateString("en-US", { month: "short" });
    monthlyRevenue[monthKey] = (monthlyRevenue[monthKey] || 0) + (order.total || 0);
  });

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const last6Months = months.slice(-6);
  
  return last6Months.map((month) => ({
    month,
    amount: monthlyRevenue[month] || 0,
  }));
});

const orderStatusData = computed(() => {
  const statusCounts: Record<string, number> = {};
  
  orders.value.forEach((order: any) => {
    const status = order.status === "DELIVERED" ? "Completed" :
                   order.status === "PENDING" ? "Pending" :
                   order.status === "PROCESSING" ? "Processing" :
                   order.status === "CANCELLED" ? "Cancelled" : "Pending";
    statusCounts[status] = (statusCounts[status] || 0) + 1;
  });

  return [
    { status: "Completed", count: statusCounts["Completed"] || 0, color: "#A3B087" },
    { status: "Pending", count: statusCounts["Pending"] || 0, color: "#435663" },
    { status: "Processing", count: statusCounts["Processing"] || 0, color: "#313647" },
    { status: "Cancelled", count: statusCounts["Cancelled"] || 0, color: "#ef4444" },
  ].filter(item => item.count > 0);
});

const recentOrders = computed(() => {
  return orders.value
    .slice()
    .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)
    .map((order: any) => ({
      id: order.orderNumber || order.id,
      date: order.createdAt,
      total: order.total,
      status: order.status === "DELIVERED" ? "Completed" :
              order.status === "PENDING" ? "Pending" :
              order.status === "PROCESSING" ? "Processing" :
              order.status === "CANCELLED" ? "Cancelled" : "Pending",
      customer: order.customer?.name || "Unknown Customer",
      items: order.items?.length || 0,
    }));
});

onMounted(() => {
  authStore.loadFromLocalStorage();
});
</script>

