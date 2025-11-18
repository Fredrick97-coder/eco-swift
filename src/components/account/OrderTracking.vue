<template>
  <div class="space-y-8">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-light text-primary dark:text-gray-100 mb-2">
        Track Your Orders
      </h1>
      <p class="text-gray-600 dark:text-gray-400">
        Monitor the status and location of your active orders in real-time.
      </p>
    </div>

    <!-- Active Orders -->
    <div v-if="activeOrders.length > 0" class="space-y-6">
      <OrderTrackingCard
        v-for="order in activeOrders"
        :key="order.id"
        :order="order"
        @view-details="handleViewDetails"
      />
    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-20">
      <TruckIcon class="w-24 h-24 mx-auto text-gray-300 dark:text-gray-700 mb-6" />
      <h2 class="text-2xl font-light text-primary dark:text-gray-100 mb-4">
        No Active Orders
      </h2>
      <p class="text-gray-600 dark:text-gray-400 mb-8">
        You don't have any orders in transit at the moment.
      </p>
      <router-link
        to="/"
        class="inline-block bg-primary dark:bg-gray-800 text-light dark:text-gray-100 px-8 py-3 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
      >
        Start Shopping
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useQuery } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import { TruckIcon } from "@heroicons/vue/24/outline";
import OrderTrackingCard from "@/components/account/OrderTrackingCard.vue";
import { useAuthStore } from "@/stores/auth";
import { useModalStore } from "@/stores/modal";

const authStore = useAuthStore();
const modalStore = useModalStore();

// GraphQL Query for User Orders
const MY_ORDERS_QUERY = gql`
  query MyOrders($status: OrderStatus, $limit: Int, $offset: Int) {
    myOrders(status: $status, limit: $limit, offset: $offset) {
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

// Fetch all user orders (we'll filter for active ones)
const { result: ordersResult } = useQuery(
  MY_ORDERS_QUERY,
  () => ({
    status: null, // Get all orders
    limit: 100,
    offset: 0,
  }),
  {
    enabled: computed(() => !!authStore.isAuthenticated),
    fetchPolicy: "cache-and-network",
  }
);

// Transform GraphQL orders to active orders format
const activeOrders = computed(() => {
  if (!ordersResult.value?.myOrders) return [];
  
  // Filter for active orders (PENDING, PROCESSING, SHIPPED)
  const activeStatuses = ['PENDING', 'PROCESSING', 'SHIPPED'];
  const orders = ordersResult.value.myOrders.filter((order: any) => 
    activeStatuses.includes(order.status)
  );
  
  return orders.map((order: any) => {
    // Generate timeline based on order status
    const timeline = generateTimeline(order);
    
    // Calculate estimated delivery (7 days from order date)
    const orderDate = new Date(order.createdAt);
    const estimatedDelivery = new Date(orderDate);
    estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);
    
    return {
      id: order.orderNumber || order.id,
      orderDate: order.createdAt,
      estimatedDelivery: estimatedDelivery.toISOString(),
      total: order.total,
      status: formatStatusForTracking(order.status), // Display status for UI
      originalStatus: order.status, // Keep original status for reference
      currentLocation: getCurrentLocation(order.status),
      trackingNumber: order.orderNumber || order.id,
      items: order.items?.map((item: any) => ({
        name: item.product?.name || "Unknown Product",
        quantity: item.quantity,
        image: item.product?.images?.[0] || "",
      })) || [],
      timeline,
      fullOrder: order, // Keep full order for details
    };
  });
});

const formatStatusForTracking = (status: string) => {
  const statusMap: Record<string, string> = {
    PENDING: "Pending",
    PROCESSING: "Processing",
    SHIPPED: "Shipped",
    DELIVERED: "Delivered",
    CANCELLED: "Cancelled",
  };
  return statusMap[status] || status;
};

const getCurrentLocation = (status: string) => {
  const locationMap: Record<string, string> = {
    PENDING: "Warehouse",
    PROCESSING: "Warehouse",
    SHIPPED: "Distribution Center, Los Angeles",
    DELIVERED: "Delivered",
  };
  return locationMap[status] || "Warehouse";
};

type TimelineItem = {
  status: string;
  date: string | null;
  time: string | null;
  completed: boolean;
  current?: boolean;
};

const generateTimeline = (order: any): TimelineItem[] => {
  const orderDate = new Date(order.createdAt);
  const status = order.status;
  
  const timeline: TimelineItem[] = [
    {
      status: "Order Placed",
      date: orderDate.toISOString().split('T')[0],
      time: orderDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      completed: true,
    },
  ];
  
  if (status === 'PROCESSING' || status === 'SHIPPED' || status === 'DELIVERED') {
    const processingDate = new Date(orderDate);
    processingDate.setDate(processingDate.getDate() + 1);
    timeline.push({
      status: "Processing",
      date: processingDate.toISOString().split('T')[0],
      time: processingDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      completed: true,
      current: status === 'PROCESSING',
    });
  }
  
  if (status === 'SHIPPED' || status === 'DELIVERED') {
    const shippedDate = new Date(orderDate);
    shippedDate.setDate(shippedDate.getDate() + 2);
    timeline.push({
      status: "Shipped",
      date: shippedDate.toISOString().split('T')[0],
      time: shippedDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      completed: true,
      current: status === 'SHIPPED',
    });
    
    const transitDate = new Date(orderDate);
    transitDate.setDate(transitDate.getDate() + 3);
    timeline.push({
      status: "In Transit",
      date: transitDate.toISOString().split('T')[0],
      time: transitDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      completed: status === 'DELIVERED',
      current: status === 'SHIPPED',
    });
  }
  
  if (status === 'DELIVERED') {
    const deliveredDate = new Date(order.updatedAt || orderDate);
    deliveredDate.setDate(deliveredDate.getDate() + 5);
    timeline.push({
      status: "Delivered",
      date: deliveredDate.toISOString().split('T')[0],
      time: deliveredDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      completed: true,
      current: true,
    });
  } else {
    // Add future steps
    timeline.push({
      status: "Out for Delivery",
      date: null,
      time: null,
      completed: false,
    });
    timeline.push({
      status: "Delivered",
      date: null,
      time: null,
      completed: false,
    });
  }
  
  return timeline;
};

const handleViewDetails = (orderId: string) => {
  const order = activeOrders.value.find((o: { id: string }) => o.id === orderId);
  if (order && order.fullOrder) {
    // Open order details modal
    modalStore.openOrderDetails(order.fullOrder);
  }
};

onMounted(() => {
  authStore.loadFromLocalStorage();
});
</script>

