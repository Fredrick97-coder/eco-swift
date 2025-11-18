import { defineStore } from 'pinia';

export interface CartItem {
  id: string;
  productId: string | number;
  name: string;
  price: number;
  quantity: number;
  size?: string;
  color?: string;
  image: string;
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
  }),

  getters: {
    totalItems: (state) => {
      return state.items.reduce((sum, item) => sum + item.quantity, 0);
    },

    subtotal: (state) => {
      return state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },

    total: (state) => {
      const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const shipping = subtotal >= 50 ? 0 : 5.99;
      const tax = subtotal * 0.08;
      return subtotal + shipping + tax;
    },

    shippingCost: (state) => {
      const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      return subtotal >= 50 ? 0 : 5.99;
    },

    tax: (state) => {
      const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      return subtotal * 0.08;
    },
  },

  actions: {
    addItem(product: {
      id: string | number;
      name: string;
      price: number;
      image: string;
    }, quantity: number = 1, size?: string, color?: string) {
      const existingItem = this.items.find(
        (item) =>
          item.productId === product.id &&
          item.size === size &&
          item.color === color
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        const cartItem: CartItem = {
          id: `${product.id}-${size || 'default'}-${color || 'default'}-${Date.now()}`,
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity,
          size,
          color,
          image: product.image,
        };
        this.items.push(cartItem);
      }

      // Persist to localStorage
      this.saveToLocalStorage();
    },

    removeItem(itemId: string) {
      const index = this.items.findIndex((item) => item.id === itemId);
      if (index > -1) {
        this.items.splice(index, 1);
        this.saveToLocalStorage();
      }
    },

    updateQuantity(itemId: string, quantity: number) {
      const item = this.items.find((item) => item.id === itemId);
      if (item) {
        if (quantity <= 0) {
          this.removeItem(itemId);
        } else {
          item.quantity = quantity;
          this.saveToLocalStorage();
        }
      }
    },

    clearCart() {
      this.items = [];
      this.saveToLocalStorage();
    },

    saveToLocalStorage() {
      localStorage.setItem('cart', JSON.stringify(this.items));
    },

    loadFromLocalStorage() {
      const saved = localStorage.getItem('cart');
      if (saved) {
        try {
          this.items = JSON.parse(saved);
        } catch (error) {
          console.error('Error loading cart from localStorage:', error);
        }
      }
    },
  },
});

