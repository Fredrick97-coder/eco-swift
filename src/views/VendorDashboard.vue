<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Sidebar Navigation -->
        <div class="lg:col-span-1">
          <VendorSidebar
            :active-tab="activeTab"
            @change-tab="handleTabChange"
          />
        </div>

        <!-- Main Content -->
        <div class="lg:col-span-3">
          <component :is="currentComponent" @change-tab="handleTabChange" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import VendorSidebar from "@/components/vendor/VendorSidebar.vue";
import VendorDashboardOverview from "@/components/vendor/VendorDashboardOverview.vue";
import ProductsManagement from "@/components/vendor/ProductsManagement.vue";
import OrdersManagement from "@/components/vendor/OrdersManagement.vue";
import VendorAnalytics from "@/components/vendor/VendorAnalytics.vue";
import VendorSettings from "@/components/vendor/VendorSettings.vue";

const route = useRoute();
const router = useRouter();
const activeTab = ref<string>("dashboard");

const currentComponent = computed(() => {
  const components: Record<string, any> = {
    dashboard: VendorDashboardOverview,
    products: ProductsManagement,
    orders: OrdersManagement,
    analytics: VendorAnalytics,
    settings: VendorSettings,
  };
  return components[activeTab.value] || VendorDashboardOverview;
});

const updateTabFromRoute = () => {
  const tab = route.query.tab as string;
  if (
    tab &&
    ["dashboard", "products", "orders", "analytics", "settings"].includes(tab)
  ) {
    activeTab.value = tab;
  } else {
    activeTab.value = "dashboard";
  }
};

const handleTabChange = (tab: string) => {
  activeTab.value = tab;
  router.push({ path: "/vendor", query: { tab } });
};

onMounted(() => {
  updateTabFromRoute();
});

// Watch for route changes
watch(
  () => route.query.tab,
  () => {
    updateTabFromRoute();
  }
);
</script>

