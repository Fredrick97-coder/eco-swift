import { reactive } from "vue";

// Global modal state management
export const useModals = () => {
  const quickViewModal = reactive({
    isOpen: false,
    product: null as any,
  });

  const addToCartNotification = reactive({
    isVisible: false,
    product: null as any,
    quantity: 1,
  });

  const sizeGuideModal = reactive({
    isOpen: false,
  });

  const newsletterModal = reactive({
    isOpen: false,
  });

  const openQuickView = (product: any) => {
    quickViewModal.product = product;
    quickViewModal.isOpen = true;
  };

  const closeQuickView = () => {
    quickViewModal.isOpen = false;
    quickViewModal.product = null;
  };

  const showAddToCartNotification = (product: any, quantity: number = 1) => {
    addToCartNotification.product = product;
    addToCartNotification.quantity = quantity;
    addToCartNotification.isVisible = true;
  };

  const hideAddToCartNotification = () => {
    addToCartNotification.isVisible = false;
    addToCartNotification.product = null;
  };

  const openSizeGuide = () => {
    sizeGuideModal.isOpen = true;
  };

  const closeSizeGuide = () => {
    sizeGuideModal.isOpen = false;
  };

  const openNewsletter = () => {
    // Check if user has dismissed it
    const dismissed = localStorage.getItem("newsletterModalDismissed");
    if (!dismissed) {
      newsletterModal.isOpen = true;
    }
  };

  const closeNewsletter = () => {
    newsletterModal.isOpen = false;
  };

  return {
    quickViewModal,
    addToCartNotification,
    sizeGuideModal,
    newsletterModal,
    openQuickView,
    closeQuickView,
    showAddToCartNotification,
    hideAddToCartNotification,
    openSizeGuide,
    closeSizeGuide,
    openNewsletter,
    closeNewsletter,
  };
};

