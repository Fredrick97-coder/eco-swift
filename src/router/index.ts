import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useToastStore } from '@/stores/toast';
import Home from '../views/Home.vue';
import CategoryDetails from '../views/CategoryDetails.vue';
import ProductDetails from '../views/ProductDetails.vue';
import Cart from '../views/Cart.vue';
import Checkout from '../views/Checkout.vue';
import OrderConfirmation from '../views/OrderConfirmation.vue';
import Login from '../views/Login.vue';
import Signup from '../views/Signup.vue';
import ForgotPassword from '../views/ForgotPassword.vue';
import VerifyOTP from '../views/VerifyOTP.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/category/:slug',
      name: 'category',
      component: CategoryDetails,
      props: true,
    },
    {
      path: '/product/:id',
      name: 'product',
      component: ProductDetails,
      props: true,
    },
    {
      path: '/cart',
      name: 'cart',
      component: Cart,
    },
    {
      path: '/wishlist',
      name: 'wishlist',
      component: () => import('../views/Wishlist.vue'),
    },
    {
      path: '/checkout',
      name: 'checkout',
      component: Checkout,
    },
    {
      path: '/order-confirmation',
      name: 'order-confirmation',
      component: OrderConfirmation,
    },
    {
      path: '/account',
      name: 'account',
      component: () => import('../views/Account.vue'),
      meta: { requiresAuth: true, role: 'buyer' },
    },
    {
      path: '/vendor',
      name: 'vendor-dashboard',
      component: () => import('../views/VendorDashboard.vue'),
      meta: { requiresAuth: true, role: 'vendor' },
    },
    {
      path: '/admin',
      name: 'admin-dashboard',
      component: () => import('../views/AdminDashboard.vue'),
      meta: { requiresAuth: true, role: 'admin' },
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
      meta: { requiresGuest: true },
    },
    {
      path: '/signup',
      name: 'signup',
      component: Signup,
      meta: { requiresGuest: true },
    },
    {
      path: '/forgot-password',
      name: 'forgot-password',
      component: ForgotPassword,
      meta: { requiresGuest: true },
    },
    {
      path: '/verify-otp',
      name: 'verify-otp',
      component: VerifyOTP,
      meta: { requiresGuest: true },
    },
    {
      path: '/faq',
      name: 'faq',
      component: () => import('../views/FAQ.vue'),
    },
    {
      path: '/shipping',
      name: 'shipping',
      component: () => import('../views/ShippingInfo.vue'),
    },
    {
      path: '/returns',
      name: 'returns',
      component: () => import('../views/Returns.vue'),
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/Contact.vue'),
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: () => import('../views/PrivacyPolicy.vue'),
    },
    {
      path: '/terms',
      name: 'terms',
      component: () => import('../views/TermsOfService.vue'),
    },
  ],
});

// Navigation guard
router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore();
  const toastStore = useToastStore();

  // Load auth state from localStorage if not already loaded
  if (!authStore.isAuthenticated && !authStore.user) {
    authStore.loadFromLocalStorage();
  }

  const isAuthenticated = authStore.isAuthenticated;
  const userRole = authStore.user?.role;

  // Check if route requires authentication
  if (to.meta.requiresAuth) {
    if (!isAuthenticated) {
      // Not authenticated - redirect to login
      toastStore.info('Please log in to access this page');
      next({ name: 'login', query: { redirect: to.fullPath } });
      return;
    }

    // Check role-based access
    const requiredRole = to.meta.role as string;
    if (requiredRole && userRole !== requiredRole) {
      // Wrong role - redirect to appropriate dashboard
      toastStore.warning('You do not have permission to access this page');
      
      if (userRole === 'admin') {
        next({ name: 'admin-dashboard' });
      } else if (userRole === 'vendor') {
        next({ name: 'vendor-dashboard' });
      } else if (userRole === 'buyer') {
        next({ name: 'account' });
      } else {
        next({ name: 'home' });
      }
      return;
    }
  }

  // Check if route requires guest (not authenticated)
  if (to.meta.requiresGuest) {
    if (isAuthenticated) {
      // Already authenticated - redirect to appropriate dashboard
      if (userRole === 'admin') {
        next({ name: 'admin-dashboard' });
      } else if (userRole === 'vendor') {
        next({ name: 'vendor-dashboard' });
      } else if (userRole === 'buyer') {
        next({ name: 'account' });
      } else {
        next({ name: 'home' });
      }
      return;
    }
  }

  // Allow navigation
  next();
});

export default router;

