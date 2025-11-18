<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
    <!-- Order Header -->
    <div class="flex items-start justify-between mb-6">
      <div class="flex-1">
        <div class="flex items-center gap-4 mb-2">
          <h3 class="text-xl font-medium text-primary dark:text-gray-100">
            Order {{ order.id }}
          </h3>
          <span
            :class="[
              'px-3 py-1 rounded-full text-sm font-medium',
              getStatusClass(order.status),
            ]"
          >
            {{ order.status }}
          </span>
        </div>
        <div class="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
          <span>Placed: {{ formatDate(order.orderDate) }}</span>
          <span>•</span>
          <span>Est. Delivery: {{ formatDate(order.estimatedDelivery) }}</span>
        </div>
      </div>
      <div class="text-right">
        <div class="text-2xl font-bold text-primary dark:text-gray-100 mb-1">
          ${{ order.total.toFixed(2) }}
        </div>
        <button
          @click="$emit('view-details', order.id)"
          class="text-sm text-accent hover:text-accent/80 font-medium"
        >
          View Details
        </button>
      </div>
    </div>

    <!-- Items -->
    <div class="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
      <div class="flex gap-4">
        <div
          v-for="(item, index) in order.items"
          :key="index"
          class="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden"
        >
          <img
            :src="item.image"
            :alt="item.name"
            class="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>

    <!-- Tracking Timeline -->
    <div class="space-y-4">
      <div class="flex items-center justify-between mb-4">
        <h4 class="font-medium text-primary dark:text-gray-100">Tracking</h4>
        <span class="text-sm text-gray-600 dark:text-gray-400">
          {{ order.trackingNumber }}
        </span>
      </div>
      <div class="relative">
        <div
          v-for="(step, index) in order.timeline"
          :key="index"
          class="flex gap-4 mb-4 last:mb-0"
        >
          <!-- Timeline Line -->
          <div class="flex flex-col items-center">
            <div
              :class="[
                'w-3 h-3 rounded-full border-2 transition-all',
                step.completed
                  ? 'bg-accent border-accent'
                  : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600',
                step.current && 'ring-4 ring-accent/20',
              ]"
            ></div>
            <div
              v-if="index < order.timeline.length - 1"
              :class="[
                'w-0.5 h-12 mt-1',
                step.completed
                  ? 'bg-accent'
                  : 'bg-gray-300 dark:bg-gray-600',
              ]"
            ></div>
          </div>

          <!-- Timeline Content -->
          <div class="flex-1 pb-4">
            <div
              :class="[
                'font-medium mb-1',
                step.completed
                  ? 'text-primary dark:text-gray-100'
                  : 'text-gray-400 dark:text-gray-500',
              ]"
            >
              {{ step.status }}
            </div>
            <div
              v-if="step.date"
              class="text-sm text-gray-600 dark:text-gray-400"
            >
              {{ formatDate(step.date) }} at {{ step.time }}
            </div>
            <div
              v-if="step.current"
              class="text-sm text-accent font-medium mt-1"
            >
              Current Location: {{ order.currentLocation }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  order: {
    id: string;
    orderDate: string;
    estimatedDelivery: string;
    total: number;
    status: string;
    currentLocation: string;
    trackingNumber: string;
    items: Array<{ name: string; quantity: number; image: string }>;
    timeline: Array<{
      status: string;
      date: string | null;
      time: string | null;
      completed: boolean;
      current?: boolean;
    }>;
  };
}

defineProps<Props>();
defineEmits<{
  "view-details": [orderId: string];
}>();

const formatDate = (dateString: string | null) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getStatusClass = (status: string) => {
  // Normalize status to handle both transformed and original statuses
  const normalizedStatus = status || "";
  const classes: Record<string, string> = {
    "In Transit": "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
    "Processing": "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
    "Shipped": "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400",
    "Pending": "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
    "Delivered": "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
    "Cancelled": "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400",
    // Also handle original statuses
    "PENDING": "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
    "PROCESSING": "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
    "SHIPPED": "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400",
    "DELIVERED": "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
    "CANCELLED": "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400",
  };
  return classes[normalizedStatus] || "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400";
};
</script>

