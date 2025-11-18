import { defineStore } from 'pinia';
import { encryptObject, decryptObject } from '@/utils/encryption';

export type UserRole = 'buyer' | 'vendor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthData {
  user: User;
  token: string;
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    isAuthenticated: false,
    token: null as string | null,
  }),

  getters: {
    userInitials: (state) => {
      if (!state.user?.name) return '';
      return state.user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase();
    },
    isVendor: (state) => state.user?.role === 'vendor',
    isBuyer: (state) => state.user?.role === 'buyer',
    isAdmin: (state) => state.user?.role === 'admin',
  },

  actions: {
    login(user: User, token: string) {
      this.user = user;
      this.token = token;
      this.isAuthenticated = true;
      this.saveToLocalStorage();
    },

    logout() {
      this.user = null;
      this.token = null;
      this.isAuthenticated = false;
      localStorage.removeItem('auth');
    },

    saveToLocalStorage() {
      if (!this.user || !this.token) return;
      
      try {
        const authData: AuthData = {
          user: this.user,
          token: this.token,
        };
        
        // Encrypt the entire auth data before storing
        const encrypted = encryptObject(authData);
        localStorage.setItem('auth', encrypted);
      } catch (error) {
        console.error('Error saving auth to localStorage:', error);
      }
    },

    loadFromLocalStorage() {
      const saved = localStorage.getItem('auth');
      if (saved) {
        try {
          // Decrypt the stored auth data
          const data = decryptObject<AuthData>(saved);
          this.user = data.user;
          this.token = data.token;
          this.isAuthenticated = !!this.token;
        } catch (error) {
          console.error('Error loading auth from localStorage:', error);
          // If decryption fails, clear the corrupted data
          localStorage.removeItem('auth');
        }
      }
    },
  },
});

