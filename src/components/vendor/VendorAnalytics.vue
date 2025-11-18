<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h2 class="text-2xl font-light text-primary dark:text-gray-100">
        Analytics & Reports
      </h2>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        Track your sales performance and insights
      </p>
    </div>

    <!-- Stats Overview -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Sales"
        :value="`$${stats.totalSales.toLocaleString()}`"
        icon="CurrencyDollarIcon"
        trend="+15.3%"
        trendUp
      />
      <StatCard
        title="Orders"
        :value="stats.totalOrders.toString()"
        icon="ShoppingBagIcon"
        trend="+8.2%"
        trendUp
      />
      <StatCard
        title="Avg. Order Value"
        :value="`$${stats.avgOrderValue.toFixed(2)}`"
        icon="CurrencyDollarIcon"
        trend="+5.1%"
        trendUp
      />
      <StatCard
        title="Conversion Rate"
        :value="`${stats.conversionRate}%`"
        icon="StarIcon"
        trend="+2.4%"
        trendUp
      />
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Sales Chart -->
      <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
          Sales Over Time
        </h3>
        <SalesChart :data="salesData" />
      </div>

      <!-- Top Products Chart -->
      <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
          Top Selling Products
        </h3>
        <TopProductsChart :data="topProductsData" />
      </div>
    </div>

    <!-- Additional Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Revenue by Category -->
      <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
          Revenue by Category
        </h3>
        <CategoryRevenueChart :data="categoryRevenueData" />
      </div>

      <!-- Customer Demographics -->
      <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-xl font-light text-primary dark:text-gray-100 mb-6">
          Customer Demographics
        </h3>
        <CustomerDemographicsChart :data="demographicsData" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useQuery } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import StatCard from "@/components/account/StatCard.vue";
import SalesChart from "@/components/vendor/SalesChart.vue";
import TopProductsChart from "@/components/vendor/TopProductsChart.vue";
import CategoryRevenueChart from "@/components/vendor/CategoryRevenueChart.vue";
import CustomerDemographicsChart from "@/components/vendor/CustomerDemographicsChart.vue";
import { useAuthStore } from "@/stores/auth";

const authStore = useAuthStore();

// GraphQL Queries
const VENDOR_ORDERS_QUERY = gql`
  query VendorOrdersAnalytics($vendorId: ID!) {
    orders(vendorId: $vendorId, limit: 1000) {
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
      customer {
        id
        name
        email
      }
      createdAt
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

const orders = computed(() => ordersResult.value?.orders || []);

const stats = computed(() => {
  const totalSales = orders.value.reduce((sum: number, order: any) => sum + (order.total || 0), 0);
  const totalOrders = orders.value.length;
  const avgOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;
  // Conversion rate is a placeholder - would need view data to calculate properly
  const conversionRate = 3.2; // This would need to be calculated from actual view/order data

  return {
    totalSales,
    totalOrders,
    avgOrderValue,
    conversionRate,
  };
});

const salesData = computed(() => {
  const monthlySales: Record<string, number> = {};
  
  orders.value.forEach((order: any) => {
    const date = new Date(order.createdAt);
    const monthKey = date.toLocaleDateString("en-US", { month: "short" });
    monthlySales[monthKey] = (monthlySales[monthKey] || 0) + (order.total || 0);
  });

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const last6Months = months.slice(-6);
  
  return last6Months.map((month) => ({
    month,
    sales: monthlySales[month] || 0,
  }));
});

const topProductsData = computed(() => {
  const productSales: Record<string, { name: string; sales: number; revenue: number }> = {};
  
  orders.value.forEach((order: any) => {
    order.items?.forEach((item: any) => {
      const productName = item.product?.name || "Unknown Product";
      const itemRevenue = (item.price || 0) * (item.quantity || 0);
      
      if (!productSales[productName]) {
        productSales[productName] = {
          name: productName,
          sales: 0,
          revenue: 0,
        };
      }
      
      productSales[productName].sales += item.quantity || 0;
      productSales[productName].revenue += itemRevenue;
    });
  });

  return Object.values(productSales)
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 4);
});

const categoryRevenueData = computed(() => {
  const categoryRevenue: Record<string, number> = {};
  
  orders.value.forEach((order: any) => {
    order.items?.forEach((item: any) => {
      const categoryName = item.product?.category?.name || "Other";
      const itemRevenue = (item.price || 0) * (item.quantity || 0);
      categoryRevenue[categoryName] = (categoryRevenue[categoryName] || 0) + itemRevenue;
    });
  });

  const colors = ["#A3B087", "#435663", "#313647", "#FFF8D4", "#ef4444"];
  
  return Object.entries(categoryRevenue)
    .map(([category, revenue], index) => ({
      category,
      revenue: revenue as number,
      color: colors[index % colors.length],
    }))
    .sort((a, b) => b.revenue - a.revenue);
});

// Customer demographics would require user age data which we don't have
// This is a placeholder - in a real app, you'd need to store customer age/demographics
const demographicsData = computed(() => {
  // Since we don't have age data, we'll use a placeholder
  // In a real implementation, you'd need to add age/demographic fields to the User model
  return [
    { age: "18-25", count: 0 },
    { age: "26-35", count: 0 },
    { age: "36-45", count: 0 },
    { age: "46+", count: 0 },
  ];
});

onMounted(() => {
  authStore.loadFromLocalStorage();
});
</script>

