<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 pt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-light text-primary dark:text-gray-100 mb-2">
          Checkout
        </h1>
        <nav class="text-sm text-gray-600 dark:text-gray-400">
          <router-link to="/cart" class="hover:text-accent transition-colors">
            Cart
          </router-link>
          <span class="mx-2">/</span>
          <span class="text-primary dark:text-gray-200">Checkout</span>
        </nav>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Checkout Form -->
        <div class="lg:col-span-2 space-y-8">
          <!-- Shipping Information -->
          <CheckoutSection title="Shipping Information">
            <div class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    First Name *
                  </label>
                  <input
                    v-model="shippingInfo.firstName"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Last Name *
                  </label>
                  <input
                    v-model="shippingInfo.lastName"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address *
                </label>
                <input
                  v-model="shippingInfo.email"
                  type="email"
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Phone Number *
                </label>
                <input
                  v-model="shippingInfo.phone"
                  type="tel"
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Address *
                </label>
                <input
                  v-model="shippingInfo.address"
                  type="text"
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    City *
                  </label>
                  <input
                    v-model="shippingInfo.city"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    State *
                  </label>
                  <input
                    v-model="shippingInfo.state"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    ZIP Code *
                  </label>
                  <input
                    v-model="shippingInfo.zipCode"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>
            </div>
          </CheckoutSection>

          <!-- Payment Information -->
          <CheckoutSection title="Payment Information">
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Card Number *
                </label>
                <input
                  v-model="paymentInfo.cardNumber"
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  maxlength="19"
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  @input="formatCardNumber"
                />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Expiry Date *
                  </label>
                  <input
                    v-model="paymentInfo.expiryDate"
                    type="text"
                    placeholder="MM/YY"
                    maxlength="5"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                    @input="formatExpiryDate"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    CVV *
                  </label>
                  <input
                    v-model="paymentInfo.cvv"
                    type="text"
                    placeholder="123"
                    maxlength="4"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Cardholder Name *
                </label>
                <input
                  v-model="paymentInfo.cardholderName"
                  type="text"
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>
          </CheckoutSection>

          <!-- Billing Address -->
          <CheckoutSection title="Billing Address">
            <div class="flex items-center mb-4">
              <input
                id="same-as-shipping"
                v-model="billingSameAsShipping"
                type="checkbox"
                class="w-4 h-4 text-accent border-gray-300 dark:border-gray-700 rounded focus:ring-accent"
              />
              <label
                for="same-as-shipping"
                class="ml-2 text-sm text-gray-700 dark:text-gray-300"
              >
                Same as shipping address
              </label>
            </div>
            <div v-if="!billingSameAsShipping" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Address *
                </label>
                <input
                  v-model="billingInfo.address"
                  type="text"
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    City *
                  </label>
                  <input
                    v-model="billingInfo.city"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    State *
                  </label>
                  <input
                    v-model="billingInfo.state"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    ZIP Code *
                  </label>
                  <input
                    v-model="billingInfo.zipCode"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>
            </div>
          </CheckoutSection>
        </div>

        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 sticky top-24">
            <h2 class="text-2xl font-light text-primary dark:text-gray-100 mb-6">
              Order Summary
            </h2>

            <!-- Order Items -->
            <div v-if="orderItems.length > 0" class="space-y-4 mb-6 max-h-64 overflow-y-auto">
              <div
                v-for="item in orderItems"
                :key="item.id"
                class="flex gap-3"
              >
                <div class="w-16 h-16 flex-shrink-0 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                  <img
                    :src="item.image"
                    :alt="item.name"
                    class="w-full h-full object-cover"
                  />
                </div>
                <div class="flex-1 min-w-0">
                  <h4 class="text-sm font-medium text-primary dark:text-gray-100 truncate">
                    {{ item.name }}
                  </h4>
                  <p class="text-xs text-gray-600 dark:text-gray-400">
                    Qty: {{ item.quantity }}
                    <span v-if="item.size" class="ml-2">• Size: {{ item.size }}</span>
                    <span v-if="item.color" class="ml-2">• Color: {{ item.color }}</span>
                  </p>
                  <p class="text-sm font-medium text-primary dark:text-gray-100">
                    ${{ (item.price * item.quantity).toFixed(2) }}
                  </p>
                </div>
              </div>
            </div>
            <div v-else class="text-center py-8 text-gray-600 dark:text-gray-400">
              <p>No items in cart</p>
            </div>

            <div class="border-t border-gray-300 dark:border-gray-700 pt-4 space-y-3 mb-6">
              <div class="flex justify-between text-gray-700 dark:text-gray-300">
                <span>Subtotal</span>
                <span>${{ subtotal.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-gray-700 dark:text-gray-300">
                <span>Shipping</span>
                <span class="text-accent">
                  {{ shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}` }}
                </span>
              </div>
              <div class="flex justify-between text-gray-700 dark:text-gray-300">
                <span>Tax</span>
                <span>${{ tax.toFixed(2) }}</span>
              </div>
              <div class="border-t border-gray-300 dark:border-gray-700 pt-3 mt-3">
                <div class="flex justify-between text-xl font-bold text-primary dark:text-gray-100">
                  <span>Total</span>
                  <span>${{ total.toFixed(2) }}</span>
                </div>
              </div>
            </div>

            <button
              @click="handlePlaceOrder"
              :disabled="isProcessing"
              class="w-full bg-primary dark:bg-gray-800 text-light dark:text-gray-100 py-4 px-6 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mb-4"
            >
              <span v-if="!isProcessing">Place Order</span>
              <span v-else class="flex items-center justify-center gap-2">
                <svg
                  class="animate-spin h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4"
                  ></circle>
                  <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Processing...
              </span>
            </button>

            <div class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <ShieldCheckIcon class="w-5 h-5 text-accent" />
              <span>Secure payment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useMutation } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import { useAuthStore } from "@/stores/auth";
import { useToastStore } from "@/stores/toast";
import { useCartStore } from "@/stores/cart";
import { ShieldCheckIcon } from "@heroicons/vue/24/outline";
import CheckoutSection from "@/components/checkout/CheckoutSection.vue";

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();
const toastStore = useToastStore();
const cartStore = useCartStore();

// Use cart items from store
const orderItems = computed(() => cartStore.items);

const shippingInfo = ref({
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  zipCode: "",
  country: "United States",
});

const paymentInfo = ref({
  cardNumber: "",
  expiryDate: "",
  cvv: "",
  cardholderName: "",
});

const billingInfo = ref({
  address: "",
  city: "",
  state: "",
  zipCode: "",
});

const billingSameAsShipping = ref(true);
const isProcessing = ref(false);

// GraphQL Mutation for creating order
const CREATE_ORDER_MUTATION = gql`
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(input: $input) {
      id
      orderNumber
      total
      status
      createdAt
    }
  }
`;

const { mutate: createOrder, onDone, onError, loading: _isOrderLoading } = useMutation(CREATE_ORDER_MUTATION);

// Use cart store getters for calculations
const subtotal = computed(() => cartStore.subtotal);
const shippingCost = computed(() => cartStore.shippingCost);
const tax = computed(() => cartStore.tax);
const total = computed(() => cartStore.total);

const formatCardNumber = (event: Event) => {
  const target = event.target as HTMLInputElement;
  let value = target.value.replace(/\s/g, "");
  if (value.length > 16) value = value.slice(0, 16);
  value = value.match(/.{1,4}/g)?.join(" ") || value;
  paymentInfo.value.cardNumber = value;
};

const formatExpiryDate = (event: Event) => {
  const target = event.target as HTMLInputElement;
  let value = target.value.replace(/\D/g, "");
  if (value.length >= 2) {
    value = value.slice(0, 2) + "/" + value.slice(2, 4);
  }
  paymentInfo.value.expiryDate = value;
};

const handlePlaceOrder = async () => {
  // Check if user is authenticated
  if (!authStore.isAuthenticated) {
    toastStore.warning("Please sign in to place an order");
    router.push("/login?redirect=" + encodeURIComponent(route.fullPath));
    return;
  }

  // Validate shipping information
  if (!shippingInfo.value.firstName || !shippingInfo.value.lastName || 
      !shippingInfo.value.email || !shippingInfo.value.address || 
      !shippingInfo.value.city || !shippingInfo.value.state || 
      !shippingInfo.value.zipCode) {
    toastStore.error("Please fill in all required shipping information");
    return;
  }

  // Validate payment information
  if (!paymentInfo.value.cardNumber || !paymentInfo.value.expiryDate || 
      !paymentInfo.value.cvv || !paymentInfo.value.cardholderName) {
    toastStore.error("Please fill in all required payment information");
    return;
  }

  isProcessing.value = true;

  // Prepare order items from cart
  const orderItems = cartStore.items.map(item => ({
    productId: String(item.productId), // Ensure it's a string
    quantity: item.quantity,
    price: item.price,
    size: item.size || undefined,
    color: item.color || undefined,
  }));

  // Prepare shipping address
  const address = {
    street: shippingInfo.value.address,
    city: shippingInfo.value.city,
    state: shippingInfo.value.state,
    zipCode: shippingInfo.value.zipCode,
    country: shippingInfo.value.country || "United States",
  };

  // Create order - useMutation handles errors via onError callback
  createOrder({
    input: {
      items: orderItems,
      shippingAddress: address,
    },
  });
};

// Handle successful order creation
onDone((result) => {
  isProcessing.value = false;
  if (result.data?.createOrder) {
    // Clear cart after successful order
    cartStore.clearCart();
    toastStore.success("Order placed successfully!");
    // Navigate to order confirmation page with order ID
    router.push(`/order-confirmation?orderId=${result.data.createOrder.id}`);
  }
});

// Handle order creation errors
onError((error: any) => {
  isProcessing.value = false;
  const errorMessage = error.graphQLErrors?.[0]?.message || 
                       error.networkError?.message || 
                       error.message || 
                       "Failed to place order. Please try again.";
  toastStore.error(errorMessage);
});

// Check authentication and cart on mount
onMounted(() => {
  // Load cart from localStorage
  cartStore.loadFromLocalStorage();

  // Check if cart is empty
  if (cartStore.items.length === 0) {
    toastStore.warning("Your cart is empty. Please add items to your cart first.");
    router.push("/cart");
    return;
  }

  // Check if user is authenticated
  if (!authStore.isAuthenticated) {
    toastStore.warning("Please sign in to proceed to checkout");
    router.push("/login?redirect=" + encodeURIComponent(route.fullPath));
  }
});
</script>

