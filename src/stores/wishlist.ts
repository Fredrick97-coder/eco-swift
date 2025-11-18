import { defineStore } from 'pinia';

export interface WishlistItem {
  id: string | number;
  name: string;
  price: number;
  image: string;
  addedAt: string;
}

export const useWishlistStore = defineStore('wishlist', {
  state: () => ({
    items: [] as WishlistItem[],
  }),

  getters: {
    totalItems: (state) => state.items.length,

    isInWishlist: (state) => (productId: string | number) => {
      if (!productId) return false;
      // Convert both to strings for comparison to handle type mismatches
      const idStr = String(productId);
      return state.items.some((item) => String(item.id) === idStr);
    },
  },

  actions: {
    addItem(product: { id: string | number; name: string; price: number; image: string }) {
      if (!this.isInWishlist(product.id)) {
        this.items.push({
          ...product,
          addedAt: new Date().toISOString(),
        });
        this.saveToLocalStorage();
      }
    },

    removeItem(productId: string | number) {
      const index = this.items.findIndex((item) => item.id === productId);
      if (index > -1) {
        this.items.splice(index, 1);
        this.saveToLocalStorage();
      }
    },

    toggleItem(product: { id: string | number; name: string; price: number; image: string }) {
      if (this.isInWishlist(product.id)) {
        this.removeItem(product.id);
      } else {
        this.addItem(product);
      }
    },

    clearWishlist() {
      this.items = [];
      this.saveToLocalStorage();
    },

    saveToLocalStorage() {
      localStorage.setItem('wishlist', JSON.stringify(this.items));
    },

    loadFromLocalStorage() {
      const saved = localStorage.getItem('wishlist');
      if (saved) {
        try {
          this.items = JSON.parse(saved);
        } catch (error) {
          // Silently fail - wishlist will be empty
          this.items = [];
        }
      }
    },
  },
});

