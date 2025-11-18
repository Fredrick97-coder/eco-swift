<template>
  <div class="space-y-8">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-light text-primary dark:text-gray-100 mb-2">
        Expenditures & Statistics
      </h1>
      <p class="text-gray-600 dark:text-gray-400">
        Track your spending patterns and view detailed analytics.
      </p>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div class="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Spent</div>
        <div class="text-3xl font-bold text-primary dark:text-gray-100 mb-2">
          ${{ totalSpent.toFixed(2) }}
        </div>
        <div class="text-sm text-green-600 dark:text-green-400">+12% from last month</div>
      </div>
      <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div class="text-sm text-gray-600 dark:text-gray-400 mb-2">Average Order</div>
        <div class="text-3xl font-bold text-primary dark:text-gray-100 mb-2">
          ${{ averageOrder.toFixed(2) }}
        </div>
        <div class="text-sm text-gray-600 dark:text-gray-400">{{ totalOrders }} orders</div>
      </div>
      <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div class="text-sm text-gray-600 dark:text-gray-400 mb-2">This Month</div>
        <div class="text-3xl font-bold text-primary dark:text-gray-100 mb-2">
          ${{ thisMonthSpent.toFixed(2) }}
        </div>
        <div class="text-sm text-gray-600 dark:text-gray-400">{{ thisMonthOrders }} orders</div>
      </div>
    </div>

    <!-- Spending Chart -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <div class="flex items-center justify-between mb-6">
        <h3 class="text-xl font-light text-primary dark:text-gray-100">
          Spending Over Time
        </h3>
        <select
          v-model="timeRange"
          class="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="6months">Last 6 Months</option>
          <option value="12months">Last 12 Months</option>
          <option value="all">All Time</option>
        </select>
      </div>
      <SpendingChart :data="spendingData" />
    </div>

    <!-- Category Breakdown -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
          Spending by Category
        </h3>
        <CategoryBreakdown :data="categoryData" />
      </div>
      <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
          Top Products
        </h3>
        <TopProductsList :products="topProducts" />
      </div>
    </div>

    <!-- Monthly Comparison -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
        Monthly Comparison
      </h3>
      <MonthlyComparison :data="monthlyData" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useQuery } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import SpendingChart from "@/components/account/SpendingChart.vue";
import CategoryBreakdown from "@/components/account/CategoryBreakdown.vue";
import TopProductsList from "@/components/account/TopProductsList.vue";
import MonthlyComparison from "@/components/account/MonthlyComparison.vue";
import { useAuthStore } from "@/stores/auth";

const authStore = useAuthStore();
const timeRange = ref("6months");

// GraphQL Query for User Orders with full details
const MY_ORDERS_QUERY = gql`
  query MyOrders($status: OrderStatus, $limit: Int, $offset: Int) {
    myOrders(status: $status, limit: $limit, offset: $offset) {
      id
      orderNumber
      total
      status
      items {
        id
        product {
          id
          name
          category {
            id
            name
          }
        }
        quantity
        price
      }
      createdAt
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

const totalSpent = computed(() => {
  return orders.value.reduce((sum: number, order: any) => sum + (order.total || 0), 0);
});

const totalOrders = computed(() => orders.value.length);

const thisMonthSpent = computed(() => {
  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();
  
  return orders.value
    .filter((order: any) => {
      const orderDate = new Date(order.createdAt);
      return orderDate.getMonth() === thisMonth && orderDate.getFullYear() === thisYear;
    })
    .reduce((sum: number, order: any) => sum + (order.total || 0), 0);
});

const thisMonthOrders = computed(() => {
  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();
  
  return orders.value.filter((order: any) => {
    const orderDate = new Date(order.createdAt);
    return orderDate.getMonth() === thisMonth && orderDate.getFullYear() === thisYear;
  }).length;
});

const averageOrder = computed(() => {
  return totalOrders.value > 0 ? totalSpent.value / totalOrders.value : 0;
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

const categoryData = computed(() => {
  const categorySpending: Record<string, number> = {};
  
  orders.value.forEach((order: any) => {
    order.items?.forEach((item: any) => {
      const categoryName = item.product?.category?.name || "Other";
      const itemTotal = (item.price || 0) * (item.quantity || 0);
      categorySpending[categoryName] = (categorySpending[categoryName] || 0) + itemTotal;
    });
  });

  const total = Object.values(categorySpending).reduce((sum: number, val: number) => sum + val, 0);
  const colors = ["#A3B087", "#435663", "#313647", "#FFF8D4", "#ef4444"];
  
  return Object.entries(categorySpending)
    .map(([category, amount], index) => ({
      category,
      amount: amount as number,
      percentage: total > 0 ? Math.round(((amount as number) / total) * 100) : 0,
      color: colors[index % colors.length],
    }))
    .sort((a, b) => b.amount - a.amount);
});

const topProducts = computed(() => {
  const productPurchases: Record<string, { name: string; purchases: number; total: number }> = {};
  
  orders.value.forEach((order: any) => {
    order.items?.forEach((item: any) => {
      const productName = item.product?.name || "Unknown Product";
      const itemTotal = (item.price || 0) * (item.quantity || 0);
      
      if (!productPurchases[productName]) {
        productPurchases[productName] = {
          name: productName,
          purchases: 0,
          total: 0,
        };
      }
      
      productPurchases[productName].purchases += item.quantity || 0;
      productPurchases[productName].total += itemTotal;
    });
  });

  return Object.values(productPurchases)
    .sort((a, b) => b.purchases - a.purchases)
    .slice(0, 4);
});

const monthlyData = computed(() => {
  const thisYearData: Record<string, number> = {};
  const lastYearData: Record<string, number> = {};
  const now = new Date();
  const currentYear = now.getFullYear();
  const lastYear = currentYear - 1;
  
  orders.value.forEach((order: any) => {
    const orderDate = new Date(order.createdAt);
    const monthKey = orderDate.toLocaleDateString("en-US", { month: "short" });
    const orderYear = orderDate.getFullYear();
    
    if (orderYear === currentYear) {
      thisYearData[monthKey] = (thisYearData[monthKey] || 0) + (order.total || 0);
    } else if (orderYear === lastYear) {
      lastYearData[monthKey] = (lastYearData[monthKey] || 0) + (order.total || 0);
    }
  });

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const last6Months = months.slice(-6);
  
  return last6Months.map((month) => ({
    month,
    thisYear: thisYearData[month] || 0,
    lastYear: lastYearData[month] || 0,
  }));
});

onMounted(() => {
  authStore.loadFromLocalStorage();
});
</script>

