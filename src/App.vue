<template>
  <div
    id="app"
    class="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300"
  >
    <RouterView />

    <!-- Global Modals -->
    <QuickViewModal
      :is-open="modalStore.quickView.isOpen"
      :product="modalStore.quickView.product"
      @close="modalStore.closeQuickView"
      @add-to-cart="handleAddToCart"
      @wishlist="handleWishlist"
      @view-details="handleViewDetails"
    />

    <AddToCartNotification
      :is-visible="modalStore.addToCartNotification.isVisible"
      :product="modalStore.addToCartNotification.product"
      :quantity="modalStore.addToCartNotification.quantity"
      @close="modalStore.hideAddToCartNotification"
    />

    <SizeGuideModal
      :is-open="modalStore.sizeGuide.isOpen"
      @close="modalStore.closeSizeGuide"
    />

    <NewsletterModal
      :is-open="modalStore.newsletter.isOpen"
      @close="modalStore.closeNewsletter"
      @subscribe="handleNewsletterSubscribe"
    />

    <!-- Vendor Modals -->
    <ProductFormModal
      :is-open="modalStore.productForm.isOpen"
      :product="modalStore.productForm.product"
      :mode="modalStore.productForm.mode"
      @close="modalStore.closeProductForm"
      @saved="handleProductSaved"
    />

    <DeleteProductModal
      :is-open="modalStore.deleteProduct.isOpen"
      :product="modalStore.deleteProduct.product"
      @close="modalStore.closeDeleteProduct"
      @deleted="handleProductDeleted"
    />

    <OrderDetailsModal
      :is-open="modalStore.orderDetails.isOpen"
      :order="modalStore.orderDetails.order"
      @close="modalStore.closeOrderDetails"
    />

    <!-- Admin Modals -->
    <CategoryFormModal
      :is-open="modalStore.categoryForm.isOpen"
      :category="modalStore.categoryForm.category"
      :mode="modalStore.categoryForm.mode"
      @close="modalStore.closeCategoryForm"
      @saved="handleCategorySaved"
    />

    <DeleteCategoryModal
      :is-open="modalStore.deleteCategory.isOpen"
      :category="modalStore.deleteCategory.category"
      @close="modalStore.closeDeleteCategory"
      @deleted="handleCategoryDeleted"
    />

    <RateProductModal
      :is-open="modalStore.rateProduct.isOpen"
      :product-id="modalStore.rateProduct.productId || ''"
      :product-name="modalStore.rateProduct.productName || ''"
      :product-image="modalStore.rateProduct.productImage || undefined"
      :order-id="modalStore.rateProduct.orderId || ''"
      :order-number="modalStore.rateProduct.orderNumber || ''"
      @close="modalStore.closeRateProduct"
      @submitted="handleReviewSubmitted"
    />

    <!-- Toast Notifications -->
    <ToastContainer />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { RouterView, useRouter, useRoute } from "vue-router";
import { useModalStore } from "@/stores/modal";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { useAuthStore } from "@/stores/auth";
import { useToastStore } from "@/stores/toast";
import { useNotificationSubscriptions } from "@/composables/useNotificationSubscriptions";
import QuickViewModal from "@/components/modals/QuickViewModal.vue";
import AddToCartNotification from "@/components/modals/AddToCartNotification.vue";
import SizeGuideModal from "@/components/modals/SizeGuideModal.vue";
import NewsletterModal from "@/components/modals/NewsletterModal.vue";
import ProductFormModal from "@/components/modals/ProductFormModal.vue";
import DeleteProductModal from "@/components/modals/DeleteProductModal.vue";
import OrderDetailsModal from "@/components/modals/OrderDetailsModal.vue";
import CategoryFormModal from "@/components/modals/CategoryFormModal.vue";
import DeleteCategoryModal from "@/components/modals/DeleteCategoryModal.vue";
import RateProductModal from "@/components/modals/RateProductModal.vue";
import ToastContainer from "@/components/ui/ToastContainer.vue";

const router = useRouter();
const route = useRoute();
const modalStore = useModalStore();
const cartStore = useCartStore();
const wishlistStore = useWishlistStore();
const authStore = useAuthStore();
const toastStore = useToastStore();

const handleAddToCart = (
  _productId: string | number,
  quantity: number,
  size: string
) => {
  const product = modalStore.quickView.product;
  if (product) {
    cartStore.addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images?.[0] || "",
      },
      quantity,
      size
    );

    // Show notification
    modalStore.showAddToCartNotification(
      {
        name: product.name,
        image: product.images?.[0] || "",
        price: product.price,
      },
      quantity
    );
  }
};

const handleWishlist = (_productId: string | number) => {
  const product = modalStore.quickView.product;
  if (product) {
    const wasInWishlist = wishlistStore.isInWishlist(product.id);
    wishlistStore.toggleItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || "",
    });

    if (wasInWishlist) {
      toastStore.success("Removed from wishlist");
    } else {
      toastStore.success("Added to wishlist");
    }
  }
};

const handleViewDetails = (productId: string | number) => {
  const targetPath = `/product/${productId}`;

  // Close modal first
  modalStore.closeQuickView();

  // Navigate to product page
  // If navigating to a different product on the same route, force update
  if (route.path.startsWith("/product/") && route.path !== targetPath) {
    // Different product, navigate normally
    router.push(targetPath).catch(() => {
      // Ignore navigation errors
    });
  } else if (route.path === targetPath) {
    // Same product page - no need to navigate, just ensure modal is closed
    // This shouldn't happen in practice, but handle it gracefully
  } else {
    // Different route entirely
    router.push(targetPath).catch(() => {
      // Ignore navigation errors
    });
  }
};

const handleNewsletterSubscribe = (email: string) => {
  // TODO: Implement newsletter subscription API call
  console.log("Newsletter subscribe:", email);
};

const handleProductSaved = () => {
  // Products will be refetched automatically via Apollo cache
  // or we can trigger a refetch if needed
};

const handleProductDeleted = () => {
  // Products will be refetched automatically via Apollo cache
  // or we can trigger a refetch if needed
};

const handleCategorySaved = () => {
  // Categories will be refetched automatically via Apollo cache
};

const handleCategoryDeleted = () => {
  // Categories will be refetched automatically via Apollo cache
};

const handleReviewSubmitted = () => {
  // Review was submitted, product rating will be updated automatically via Apollo cache
};

// Initialize stores from localStorage
onMounted(() => {
  cartStore.loadFromLocalStorage();
  wishlistStore.loadFromLocalStorage();
  authStore.loadFromLocalStorage();

  // Subscribe to notifications for all authenticated users
  if (authStore.isAuthenticated) {
    useNotificationSubscriptions((_notification) => {
      // Notifications are handled by the composable with toasts
      // Additional global handling can be added here if needed
    });
  }

  // Show newsletter modal on first visit (after 3 seconds)
  setTimeout(() => {
    modalStore.openNewsletter();
  }, 3000);
});
</script>
