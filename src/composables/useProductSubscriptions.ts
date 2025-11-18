import { useSubscription } from '@vue/apollo-composable';
import { gql } from '@apollo/client/core';
import { useAuthStore } from '@/stores/auth';
import { useToastStore } from '@/stores/toast';

const PRODUCT_CREATED_SUBSCRIPTION = gql`
  subscription ProductCreated($vendorId: ID) {
    productCreated(vendorId: $vendorId) {
      id
      name
      description
      price
      originalPrice
      images
      stock
      sku
      sizes
      colors {
        name
        value
      }
      badge
      features
      isFeatured
      category {
        id
        name
      }
      vendor {
        id
        name
      }
      createdAt
    }
  }
`;

const PRODUCT_UPDATED_SUBSCRIPTION = gql`
  subscription ProductUpdated($vendorId: ID) {
    productUpdated(vendorId: $vendorId) {
      id
      name
      description
      price
      originalPrice
      images
      stock
      sku
      sizes
      colors {
        name
        value
      }
      badge
      features
      isFeatured
      category {
        id
        name
      }
      vendor {
        id
        name
      }
      updatedAt
    }
  }
`;

const PRODUCT_DELETED_SUBSCRIPTION = gql`
  subscription ProductDeleted($vendorId: ID) {
    productDeleted(vendorId: $vendorId) {
      id
      name
      deletedAt
    }
  }
`;

export function useProductSubscriptions(onProductCreated?: (product: any) => void, onProductUpdated?: (product: any) => void, onProductDeleted?: (product: any) => void) {
  const authStore = useAuthStore();
  const toastStore = useToastStore();

  const vendorId = authStore.user?.id || null;

  // Subscribe to product created events
  const { onResult: onProductCreatedResult } = useSubscription(
    PRODUCT_CREATED_SUBSCRIPTION,
    { vendorId },
    { enabled: !!vendorId }
  );

  onProductCreatedResult((result) => {
    if (result.data?.productCreated) {
      toastStore.success(`New product created: ${result.data.productCreated.name}`);
      onProductCreated?.(result.data.productCreated);
    }
  });

  // Subscribe to product updated events
  const { onResult: onProductUpdatedResult } = useSubscription(
    PRODUCT_UPDATED_SUBSCRIPTION,
    { vendorId },
    { enabled: !!vendorId }
  );

  onProductUpdatedResult((result) => {
    if (result.data?.productUpdated) {
      toastStore.info(`Product updated: ${result.data.productUpdated.name}`);
      onProductUpdated?.(result.data.productUpdated);
    }
  });

  // Subscribe to product deleted events
  const { onResult: onProductDeletedResult } = useSubscription(
    PRODUCT_DELETED_SUBSCRIPTION,
    { vendorId },
    { enabled: !!vendorId }
  );

  onProductDeletedResult((result) => {
    if (result.data?.productDeleted) {
      toastStore.warning(`Product deleted: ${result.data.productDeleted.name}`);
      onProductDeleted?.(result.data.productDeleted);
    }
  });

  return {
    // Expose subscription controls if needed
  };
}

