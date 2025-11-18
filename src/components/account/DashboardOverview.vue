<template>
  <div class="space-y-8">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-light text-primary dark:text-gray-100 mb-2">
        Dashboard
      </h1>
      <p class="text-gray-600 dark:text-gray-400">
        Welcome back! Here's an overview of your account activity.
      </p>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Orders"
        :value="stats.totalOrders"
        icon="ShoppingBagIcon"
        trend="+12%"
        trend-up
      />
      <StatCard
        title="Total Spent"
        :value="`$${stats.totalSpent.toFixed(2)}`"
        icon="CurrencyDollarIcon"
        trend="+8%"
        trend-up
      />
      <StatCard
        title="Active Orders"
        :value="stats.activeOrders"
        icon="TruckIcon"
        trend="2 in transit"
      />
      <StatCard
        title="Loyalty Points"
        :value="stats.loyaltyPoints"
        icon="StarIcon"
        trend="+150 this month"
        trend-up
      />
    </div>

    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Spending Chart -->
      <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
          Spending Overview
        </h3>
        <SpendingChart :data="spendingData" />
      </div>

      <!-- Order Status Chart -->
      <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
          Order Status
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
        <router-link
          to="/account?tab=history"
          class="text-accent hover:text-accent/80 text-sm font-medium"
        >
          View All
        </router-link>
      </div>
      <RecentOrdersList :orders="recentOrders" />
    </div>

    <!-- Quick Actions -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
        Quick Actions
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <router-link
          to="/"
          class="flex items-center gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-accent hover:bg-accent/5 transition-all"
        >
          <ShoppingBagIcon class="w-6 h-6 text-accent" />
          <span class="font-medium text-primary dark:text-gray-100">Shop Now</span>
        </router-link>
        <router-link
          to="/account?tab=tracking"
          class="flex items-center gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-accent hover:bg-accent/5 transition-all"
        >
          <TruckIcon class="w-6 h-6 text-accent" />
          <span class="font-medium text-primary dark:text-gray-100">Track Order</span>
        </router-link>
        <router-link
          to="/account?tab=history"
          class="flex items-center gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-accent hover:bg-accent/5 transition-all"
        >
          <ClockIcon class="w-6 h-6 text-accent" />
          <span class="font-medium text-primary dark:text-gray-100">Order History</span>
        </router-link>
        <router-link
          to="/account?tab=expenditures"
          class="flex items-center gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-accent hover:bg-accent/5 transition-all"
        >
          <ChartBarIcon class="w-6 h-6 text-accent" />
          <span class="font-medium text-primary dark:text-gray-100">View Stats</span>
        </router-link>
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
  TruckIcon,
  ClockIcon,
  ChartBarIcon,
} from "@heroicons/vue/24/outline";
import StatCard from "@/components/account/StatCard.vue";
import SpendingChart from "@/components/account/SpendingChart.vue";
import OrderStatusChart from "@/components/account/OrderStatusChart.vue";
import RecentOrdersList from "@/components/account/RecentOrdersList.vue";
import { useAuthStore } from "@/stores/auth";

const authStore = useAuthStore();

// GraphQL Query for User Orders
const MY_ORDERS_QUERY = gql`
  query MyOrders($status: OrderStatus, $limit: Int, $offset: Int) {
    myOrders(status: $status, limit: $limit, offset: $offset) {
      id
      orderNumber
      total
      status
      items {
        id
        quantity
      }
      createdAt
      updatedAt
    }
  }
`;

const { result: ordersResult } = useQuery(
  MY_ORDERS_QUERY,
  () => ({
    status: null,
    limit: 1000,
    offset: 0,
  }),
  {
    enabled: computed(() => !!authStore.isAuthenticated),
    fetchPolicy: "cache-and-network",
  }
);

const orders = computed(() => ordersResult.value?.myOrders || []);

const stats = computed(() => {
  const totalOrders = orders.value.length;
  const totalSpent = orders.value.reduce((sum: number, order: any) => sum + (order.total || 0), 0);
  const activeOrders = orders.value.filter(
    (order: any) =>
      order.status === "PENDING" ||
      order.status === "PROCESSING" ||
      order.status === "SHIPPED"
  ).length;
  const loyaltyPoints = Math.floor(totalSpent / 10); // 1 point per $10 spent

  return {
    totalOrders,
    totalSpent,
    activeOrders,
    loyaltyPoints,
  };
});

const spendingData = computed(() => {
  const monthlySpending: Record<string, number> = {};
  
  orders.value.forEach((order: any) => {
    const date = new Date(order.createdAt);
    const monthKey = date.toLocaleDateString("en-US", { month: "short" });
    monthlySpending[monthKey] = (monthlySpending[monthKey] || 0) + (order.total || 0);
  });

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const last6Months = months.slice(-6);
  
  return last6Months.map((month) => ({
    month,
    amount: monthlySpending[month] || 0,
  }));
});

const orderStatusData = computed(() => {
  const statusCounts: Record<string, number> = {};
  
  orders.value.forEach((order: any) => {
    const status = order.status === "DELIVERED" ? "Delivered" :
                   order.status === "SHIPPED" ? "In Transit" :
                   order.status === "PROCESSING" ? "Processing" :
                   order.status === "CANCELLED" ? "Cancelled" : "Pending";
    statusCounts[status] = (statusCounts[status] || 0) + 1;
  });

  return [
    { status: "Delivered", count: statusCounts["Delivered"] || 0, color: "#A3B087" },
    { status: "In Transit", count: statusCounts["In Transit"] || 0, color: "#435663" },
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
      status: order.status === "DELIVERED" ? "Delivered" :
              order.status === "SHIPPED" ? "In Transit" :
              order.status === "PROCESSING" ? "Processing" :
              order.status === "PENDING" ? "Pending" :
              order.status === "CANCELLED" ? "Cancelled" : "Pending",
      items: order.items?.length || 0,
    }));
});

onMounted(() => {
  authStore.loadFromLocalStorage();
});
</script>

