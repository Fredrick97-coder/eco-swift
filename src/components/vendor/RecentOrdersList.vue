<template>
  <div class="space-y-4">
    <div
      v-for="order in orders"
      :key="order.id"
      class="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-accent transition-colors"
    >
      <div class="flex-1">
        <div class="flex items-center gap-4">
          <div>
            <p class="font-medium text-primary dark:text-gray-100">
              {{ order.id }}
            </p>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              {{ formatDate(order.date) }} • {{ order.customer }}
            </p>
          </div>
        </div>
      </div>
      <div class="flex items-center gap-6">
        <div class="text-right">
          <p class="font-medium text-primary dark:text-gray-100">
            ${{ order.total.toFixed(2) }}
          </p>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            {{ order.items }} {{ order.items === 1 ? "item" : "items" }}
          </p>
        </div>
        <span
          :class="[
            'px-3 py-1 rounded-full text-xs font-medium',
            getStatusClass(order.status),
          ]"
        >
          {{ order.status }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Order {
  id: string;
  date: string;
  total: number;
  status: string;
  customer: string;
  items: number;
}

interface Props {
  orders: Order[];
}

defineProps<Props>();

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
    Completed:
      "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300",
    Pending:
      "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300",
    Processing:
      "bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300",
    Cancelled:
      "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300",
  };
  return classes[status] || classes.Pending;
};
</script>

