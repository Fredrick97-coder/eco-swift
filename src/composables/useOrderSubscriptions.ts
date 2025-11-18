import { useSubscription } from '@vue/apollo-composable';
import { gql } from '@apollo/client/core';
import { useAuthStore } from '@/stores/auth';
import { useToastStore } from '@/stores/toast';

const ORDER_CREATED_SUBSCRIPTION = gql`
  subscription OrderCreated {
    orderCreated {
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
      createdAt
    }
  }
`;

const ORDER_STATUS_CHANGED_SUBSCRIPTION = gql`
  subscription OrderStatusChanged($vendorId: ID) {
    orderStatusChanged(vendorId: $vendorId) {
      orderId
      orderNumber
      oldStatus
      newStatus
      updatedAt
    }
  }
`;

export function useOrderSubscriptions(
  onOrderCreated?: (order: any) => void,
  onOrderStatusChanged?: (update: any) => void
) {
  const authStore = useAuthStore();
  const toastStore = useToastStore();

  const vendorId = authStore.user?.id || null;
  const isVendor = authStore.isVendor;

  // Subscribe to order created events (for vendors)
  const { onResult: onOrderCreatedResult } = useSubscription(
    ORDER_CREATED_SUBSCRIPTION,
    {},
    { enabled: isVendor }
  );

  onOrderCreatedResult((result) => {
    if (result.data?.orderCreated) {
      const order = result.data.orderCreated;
      toastStore.success(`New order received: ${order.orderNumber}`);
      onOrderCreated?.(order);
    }
  });

  // Subscribe to order status changes (for vendors)
  const { onResult: onOrderStatusChangedResult } = useSubscription(
    ORDER_STATUS_CHANGED_SUBSCRIPTION,
    { vendorId },
    { enabled: isVendor && !!vendorId }
  );

  onOrderStatusChangedResult((result) => {
    if (result.data?.orderStatusChanged) {
      const update = result.data.orderStatusChanged;
      toastStore.info(`Order ${update.orderNumber} status changed: ${update.oldStatus} → ${update.newStatus}`);
      onOrderStatusChanged?.(update);
    }
  });

  return {
    // Expose subscription controls if needed
  };
}

