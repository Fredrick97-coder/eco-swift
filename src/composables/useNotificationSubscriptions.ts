import { useSubscription } from '@vue/apollo-composable';
import { gql } from '@apollo/client/core';
import { useAuthStore } from '@/stores/auth';
import { useToastStore } from '@/stores/toast';

const NOTIFICATION_ADDED_SUBSCRIPTION = gql`
  subscription NotificationAdded($userId: ID!) {
    notificationAdded(userId: $userId) {
      id
      userId
      type
      title
      message
      read
      link
      createdAt
    }
  }
`;

export function useNotificationSubscriptions(
  onNotificationAdded?: (notification: any) => void
) {
  const authStore = useAuthStore();
  const toastStore = useToastStore();

  const userId = authStore.user?.id || null;

  // Subscribe to notification events
  const { onResult: onNotificationResult } = useSubscription(
    NOTIFICATION_ADDED_SUBSCRIPTION,
    { userId: userId || '' },
    { enabled: !!userId }
  );

  onNotificationResult((result) => {
    if (result.data?.notificationAdded) {
      const notification = result.data.notificationAdded;
      
      // Show toast based on notification type
      switch (notification.type) {
        case 'ORDER_CREATED':
          toastStore.success(notification.title || notification.message);
          break;
        case 'ORDER_UPDATED':
          toastStore.info(notification.title || notification.message);
          break;
        case 'ORDER_CANCELLED':
          toastStore.warning(notification.title || notification.message);
          break;
        case 'PRODUCT_LOW_STOCK':
          toastStore.warning(notification.title || notification.message);
          break;
        default:
          toastStore.info(notification.title || notification.message);
      }
      
      onNotificationAdded?.(notification);
    }
  });

  return {
    // Expose subscription controls if needed
  };
}

