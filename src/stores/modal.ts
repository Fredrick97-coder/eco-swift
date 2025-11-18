import { defineStore } from 'pinia';

export const useModalStore = defineStore('modal', {
  state: () => ({
    quickView: {
      isOpen: false,
      product: null as any,
    },
    addToCartNotification: {
      isVisible: false,
      product: null as any,
      quantity: 1,
    },
    sizeGuide: {
      isOpen: false,
    },
    newsletter: {
      isOpen: false,
    },
    search: {
      isOpen: false,
    },
    productForm: {
      isOpen: false,
      product: null as any,
      mode: 'create' as 'create' | 'edit',
    },
    deleteProduct: {
      isOpen: false,
      product: null as any,
    },
    orderDetails: {
      isOpen: false,
      order: null as any,
    },
    categoryForm: {
      isOpen: false,
      category: null as any,
      mode: 'create' as 'create' | 'edit',
    },
    deleteCategory: {
      isOpen: false,
      category: null as any,
    },
    rateProduct: {
      isOpen: false,
      productId: null as string | null,
      productName: null as string | null,
      productImage: null as string | null,
      orderId: null as string | null,
      orderNumber: null as string | null,
    },
  }),

  actions: {
    openQuickView(product: any) {
      this.quickView.product = product;
      this.quickView.isOpen = true;
      document.body.style.overflow = 'hidden';
    },

    closeQuickView() {
      this.quickView.isOpen = false;
      this.quickView.product = null;
      document.body.style.overflow = '';
    },

    showAddToCartNotification(product: any, quantity: number = 1) {
      this.addToCartNotification.product = product;
      this.addToCartNotification.quantity = quantity;
      this.addToCartNotification.isVisible = true;
      
      // Auto-hide after 5 seconds
      setTimeout(() => {
        this.hideAddToCartNotification();
      }, 5000);
    },

    hideAddToCartNotification() {
      this.addToCartNotification.isVisible = false;
      this.addToCartNotification.product = null;
    },

    openSizeGuide() {
      this.sizeGuide.isOpen = true;
      document.body.style.overflow = 'hidden';
    },

    closeSizeGuide() {
      this.sizeGuide.isOpen = false;
      document.body.style.overflow = '';
    },

    openNewsletter() {
      const dismissed = localStorage.getItem('newsletterModalDismissed');
      if (!dismissed) {
        this.newsletter.isOpen = true;
        document.body.style.overflow = 'hidden';
      }
    },

    closeNewsletter() {
      this.newsletter.isOpen = false;
      document.body.style.overflow = '';
    },

    openSearch() {
      this.search.isOpen = true;
      document.body.style.overflow = 'hidden';
    },

    closeSearch() {
      this.search.isOpen = false;
      document.body.style.overflow = '';
    },

    openProductForm(product: any = null) {
      this.productForm.product = product;
      this.productForm.mode = product ? 'edit' : 'create';
      this.productForm.isOpen = true;
      document.body.style.overflow = 'hidden';
    },

    closeProductForm() {
      this.productForm.isOpen = false;
      this.productForm.product = null;
      document.body.style.overflow = '';
    },

    openDeleteProduct(product: any) {
      this.deleteProduct.product = product;
      this.deleteProduct.isOpen = true;
      document.body.style.overflow = 'hidden';
    },

    closeDeleteProduct() {
      this.deleteProduct.isOpen = false;
      this.deleteProduct.product = null;
      document.body.style.overflow = '';
    },

    openOrderDetails(order: any) {
      this.orderDetails.order = order;
      this.orderDetails.isOpen = true;
      document.body.style.overflow = 'hidden';
    },

    closeOrderDetails() {
      this.orderDetails.isOpen = false;
      this.orderDetails.order = null;
      document.body.style.overflow = '';
    },

    openCategoryForm(category: any = null) {
      this.categoryForm.category = category;
      this.categoryForm.mode = category ? 'edit' : 'create';
      this.categoryForm.isOpen = true;
      document.body.style.overflow = 'hidden';
    },

    closeCategoryForm() {
      this.categoryForm.isOpen = false;
      this.categoryForm.category = null;
      document.body.style.overflow = '';
    },

    openDeleteCategory(category: any) {
      this.deleteCategory.category = category;
      this.deleteCategory.isOpen = true;
      document.body.style.overflow = 'hidden';
    },

    closeDeleteCategory() {
      this.deleteCategory.isOpen = false;
      this.deleteCategory.category = null;
      document.body.style.overflow = '';
    },

    openRateProduct(productId: string, productName: string, orderId: string, orderNumber: string, productImage?: string) {
      this.rateProduct.productId = productId;
      this.rateProduct.productName = productName;
      this.rateProduct.productImage = productImage || null;
      this.rateProduct.orderId = orderId;
      this.rateProduct.orderNumber = orderNumber;
      this.rateProduct.isOpen = true;
      document.body.style.overflow = 'hidden';
    },

    closeRateProduct() {
      this.rateProduct.isOpen = false;
      this.rateProduct.productId = null;
      this.rateProduct.productName = null;
      this.rateProduct.productImage = null;
      this.rateProduct.orderId = null;
      this.rateProduct.orderNumber = null;
      document.body.style.overflow = '';
    },
  },
});

