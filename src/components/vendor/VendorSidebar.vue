<template>
  <div
    class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 sticky top-24"
  >
    <!-- User Info -->
    <div class="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
      <div class="flex items-center gap-4 mb-4">
        <div
          class="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center text-light dark:text-gray-100 text-2xl font-bold"
        >
          {{ userInitials }}
        </div>
        <div>
          <h3 class="font-medium text-primary dark:text-gray-100">
            {{ userName }}
          </h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            {{ userEmail }}
          </p>
          <span
            class="inline-block mt-1 px-2 py-0.5 text-xs font-medium bg-accent/20 text-accent rounded"
          >
            Vendor
          </span>
        </div>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="space-y-2">
      <!-- Home Link -->
      <RouterLink
        to="/"
        class="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
      >
        <ShoppingBagIcon class="w-5 h-5" />
        <span class="font-medium">Back to Store</span>
      </RouterLink>

      <button
        v-for="item in menuItems"
        :key="item.id"
        @click="$emit('change-tab', item.id)"
        :class="[
          'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left',
          activeTab === item.id
            ? 'bg-accent/10 text-accent border border-accent/20'
            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700',
        ]"
      >
        <component :is="item.icon" class="w-5 h-5" />
        <span class="font-medium">{{ item.label }}</span>
        <span
          v-if="item.badge"
          class="ml-auto bg-accent text-primary text-xs font-bold px-2 py-1 rounded-full"
        >
          {{ item.badge }}
        </span>
      </button>
    </nav>

    <!-- Logout Button -->
    <div class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
      <button
        @click="handleLogout"
        class="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
      >
        <ArrowRightOnRectangleIcon class="w-5 h-5" />
        <span class="font-medium">Logout</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useQuery } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import {
  HomeIcon,
  CubeIcon,
  ShoppingBagIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/vue/24/outline";
import { RouterLink } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useToastStore } from "@/stores/toast";

interface Props {
  activeTab: string;
}

defineProps<Props>();
const emit = defineEmits<{
  "change-tab": [tab: string];
}>();

const router = useRouter();
const authStore = useAuthStore();
const toastStore = useToastStore();

const userName = computed(() => authStore.user?.name || "Vendor");
const userEmail = computed(() => authStore.user?.email || "");
const userInitials = computed(() => authStore.userInitials);

// GraphQL queries for vendor counts
const VENDOR_PRODUCTS_COUNT_QUERY = gql`
  query VendorProductsCount($vendorId: ID!) {
    products(vendorId: $vendorId, limit: 1000) {
      id
    }
  }
`;

const VENDOR_ORDERS_COUNT_QUERY = gql`
  query VendorOrdersCount($vendorId: ID!) {
    orders(vendorId: $vendorId) {
      id
      status
    }
  }
`;

const vendorId = computed(() => authStore.user?.id || null);

const { result: productsResult } = useQuery(
  VENDOR_PRODUCTS_COUNT_QUERY,
  () => ({ vendorId: vendorId.value }),
  {
    enabled: computed(() => authStore.isAuthenticated && !!vendorId.value),
  }
);

const { result: ordersResult } = useQuery(
  VENDOR_ORDERS_COUNT_QUERY,
  () => ({ vendorId: vendorId.value }),
  {
    enabled: computed(() => authStore.isAuthenticated && !!vendorId.value),
  }
);

const productsCount = computed(() => {
  if (!productsResult.value?.products) return 0;
  return productsResult.value.products.length;
});

const pendingOrdersCount = computed(() => {
  if (!ordersResult.value?.orders) return 0;
  return ordersResult.value.orders.filter(
    (order: any) =>
      order.status === "PENDING" ||
      order.status === "PROCESSING" ||
      order.status === "SHIPPED"
  ).length;
});

const handleLogout = () => {
  authStore.logout();
  toastStore.success("You have been logged out successfully");
  router.push("/");
};

const menuItems = computed(() => [
  { id: "dashboard", label: "Dashboard", icon: HomeIcon },
  {
    id: "products",
    label: "Products",
    icon: CubeIcon,
    badge: productsCount.value > 0 ? String(productsCount.value) : undefined,
  },
  {
    id: "orders",
    label: "Orders",
    icon: ShoppingBagIcon,
    badge: pendingOrdersCount.value > 0 ? String(pendingOrdersCount.value) : undefined,
  },
  { id: "analytics", label: "Analytics", icon: ChartBarIcon },
  { id: "settings", label: "Settings", icon: Cog6ToothIcon },
]);

onMounted(() => {
  authStore.loadFromLocalStorage();
});
</script>
