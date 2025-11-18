<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 pt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Sidebar Navigation -->
        <div class="lg:col-span-1">
          <AccountSidebar
            :active-tab="activeTab"
            @change-tab="handleTabChange"
          />
        </div>

        <!-- Main Content -->
        <div class="lg:col-span-3">
          <component :is="currentComponent" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useSubscription } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import { useAuthStore } from "@/stores/auth";
import { useToastStore } from "@/stores/toast";
import AccountSidebar from "@/components/account/AccountSidebar.vue";
import DashboardOverview from "@/components/account/DashboardOverview.vue";
import OrderTracking from "@/components/account/OrderTracking.vue";
import OrderHistory from "@/components/account/OrderHistory.vue";
import Expenditures from "@/components/account/Expenditures.vue";
import ProfileSettings from "@/components/account/ProfileSettings.vue";
import { useNotificationSubscriptions } from "@/composables/useNotificationSubscriptions";

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const toastStore = useToastStore();
const activeTab = ref<string>("dashboard");

// Subscribe to order updates for buyers
const ORDER_UPDATED_SUBSCRIPTION = gql`
  subscription OrderUpdated {
    orderUpdated {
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
        }
        quantity
        price
      }
      total
      status
      updatedAt
    }
  }
`;

const { onResult: onOrderUpdated } = useSubscription(
  ORDER_UPDATED_SUBSCRIPTION,
  {},
  { enabled: authStore.isBuyer }
);

onOrderUpdated((result) => {
  if (result.data?.orderUpdated) {
    const order = result.data.orderUpdated;
    toastStore.info(`Order ${order.orderNumber} has been updated`);
    // Trigger a refetch of order data in child components
    // This will be handled by Apollo cache updates
  }
});

// Subscribe to notifications
useNotificationSubscriptions((_notification) => {
  // Notifications are handled by the composable with toasts
  // Additional handling can be added here if needed
});

const currentComponent = computed(() => {
  const components: Record<string, any> = {
    dashboard: DashboardOverview,
    tracking: OrderTracking,
    history: OrderHistory,
    expenditures: Expenditures,
    profile: ProfileSettings,
  };
  return components[activeTab.value] || DashboardOverview;
});

const updateTabFromRoute = () => {
  const tab = route.query.tab as string;
  if (
    tab &&
    ["dashboard", "tracking", "history", "expenditures", "profile"].includes(
      tab
    )
  ) {
    activeTab.value = tab;
  } else {
    activeTab.value = "dashboard";
  }
};

const handleTabChange = (tab: string) => {
  activeTab.value = tab;
  router.push({ path: "/account", query: { tab } });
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
