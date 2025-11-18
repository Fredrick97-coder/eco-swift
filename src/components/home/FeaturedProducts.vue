<template>
  <section id="products" class="py-20 bg-gray-50 dark:bg-gray-800 relative overflow-hidden">
    <!-- Background decorative elements -->
    <div
      class="absolute top-0 right-0 w-96 h-96 bg-accent/5 dark:bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"
    ></div>
    <div
      class="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"
    ></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center mb-16">
        <h2
          class="text-4xl sm:text-5xl font-extrabold text-primary dark:text-gray-100 mb-4"
        >
          Featured Products
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Handpicked sustainable products that make a difference
        </p>
      </div>

      <!-- Loading State -->
      <div
        v-if="loading"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        <ProductCardSkeleton variant="large" />
        <ProductCardSkeleton variant="medium" />
        <ProductCardSkeleton variant="medium" />
        <ProductCardSkeleton v-for="i in 3" :key="i" variant="small" />
      </div>

      <!-- Unique Asymmetric Grid Layout -->
      <div
        v-else-if="products.length > 0"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        <!-- Large Featured Card (First) -->
        <ProductCard
          v-if="products[0]"
          :product="products[0]"
          variant="large"
          @add-to-cart="handleAddToCart"
          @view-details="handleViewDetails"
          @wishlist="handleWishlist"
        />

        <!-- Medium Cards -->
        <ProductCard
          v-for="product in products.slice(1, 3)"
          :key="product.id"
          :product="product"
          variant="medium"
          @add-to-cart="handleAddToCart"
          @quick-add="handleQuickAdd"
          @wishlist="handleWishlist"
        />

        <!-- Small Compact Cards -->
        <ProductCard
          v-for="product in products.slice(3)"
          :key="product.id"
          :product="product"
          variant="small"
          @add-to-cart="handleAddToCart"
          @wishlist="handleWishlist"
        />
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12">
        <p class="text-gray-600 dark:text-gray-400">
          No featured products available
        </p>
      </div>

      <!-- View All Button -->
      <div class="text-center mt-16">
        <button
          @click="handleViewAllProducts"
          class="group relative inline-flex items-center gap-2 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 font-bold px-10 py-4 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105"
        >
          <span class="relative z-10">View All Products</span>
          <ArrowRightIcon
            class="w-5 h-5 relative z-10 transform group-hover:translate-x-1 transition-transform"
          />
          <span
            class="absolute inset-0 bg-gradient-to-r from-secondary to-primary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"
          ></span>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useQuery, useSubscription } from "@vue/apollo-composable";
import { useCartStore } from "@/stores/cart";
import { useModalStore } from "@/stores/modal";
import { ArrowRightIcon } from "@heroicons/vue/24/outline";
import ProductCard from "@/components/ui/ProductCard.vue";
import ProductCardSkeleton from "@/components/ui/ProductCardSkeleton.vue";
import type { Product } from "@/components/ui/ProductCard.vue";
import { FEATURED_PRODUCTS_QUERY } from "@/graphql/operations/product.queries";
import {
  PRODUCT_CREATED_SUBSCRIPTION,
  PRODUCT_UPDATED_SUBSCRIPTION,
  PRODUCT_DELETED_SUBSCRIPTION,
} from "@/graphql/operations/product.subscriptions";

const router = useRouter();
const cartStore = useCartStore();
const modalStore = useModalStore();

const { result: productsResult, loading, refetch: refetchProducts } = useQuery(
  FEATURED_PRODUCTS_QUERY,
  {
    limit: 12,
  },
  {
    fetchPolicy: "cache-and-network",
  }
);

// Subscribe to product created events
const { onResult: onProductCreated, onError: onProductCreatedError } =
  useSubscription(PRODUCT_CREATED_SUBSCRIPTION, {}, { enabled: true });

onProductCreated((result) => {
  if (result.data?.productCreated?.isFeatured) {
    // Refetch featured products when a new featured product is created
    refetchProducts();
  }
});

onProductCreatedError((error: any) => {
  console.error("Product created subscription error:", error);
});

// Subscribe to product updated events
const { onResult: onProductUpdated, onError: onProductUpdatedError } =
  useSubscription(PRODUCT_UPDATED_SUBSCRIPTION, {}, { enabled: true });

onProductUpdated(() => {
  // Always refetch when a product is updated
  // This ensures the featured products list is always up to date
  // The query will filter by isFeatured, so only featured products will be shown
  refetchProducts();
});

onProductUpdatedError((error) => {
  console.error("Product updated subscription error:", error);
});

// Subscribe to product deleted events
const { onResult: onProductDeleted, onError: onProductDeletedError } =
  useSubscription(PRODUCT_DELETED_SUBSCRIPTION, {}, { enabled: true });

onProductDeleted((result) => {
  if (result.data?.productDeleted) {
    const deletedProduct = result.data.productDeleted;
    const currentProducts = productsResult.value?.products || [];

    // Check if the deleted product is in the featured list
    const productIndex = currentProducts.findIndex(
      (p: any) => p.id === deletedProduct.id
    );

    if (productIndex >= 0) {
      // Remove deleted product from featured list
      refetchProducts();
    }
  }
});

onProductDeletedError((error) => {
  console.error("Product deleted subscription error:", error);
});

// Transform GraphQL products to ProductCard format
const products = computed<Product[]>(() => {
  if (!productsResult.value?.products) return [];

  return productsResult.value.products.map((p: any) => ({
    id: p.id, // Keep as string (MongoDB ObjectId)
    name: p.name,
    description: p.description || "",
    price: p.price,
    originalPrice: p.originalPrice,
    currency: p.currency,
    badge: p.badge || undefined,
    image: p.images && p.images.length > 0 ? p.images[0] : undefined,
    sizes: p.sizes || [],
    category: p.category
      ? {
          name: p.category.name,
          slug: p.category.slug,
        }
      : undefined,
  }));
});

const handleAddToCart = (productId: string | number) => {
  const product = products.value.find((p) => p.id === productId);
  if (product) {
    cartStore.addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image || "",
      },
      1
    );

    // Show notification
    modalStore.showAddToCartNotification(
      {
        name: product.name,
        image: product.image || "",
        price: product.price,
      },
      1
    );
  }
};

const handleQuickAdd = (productId: string | number) => {
  // Same as add to cart for now
  handleAddToCart(productId);
};

const handleViewDetails = (productId: string | number) => {
  router.push(`/product/${productId}`);
};

const handleWishlist = (_productId: string | number) => {
  // Wishlist is handled by ProductCard component via store
  // This handler is just for the emit event
};

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    const headerOffset = 80; // Account for fixed header
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
};

const handleViewAllProducts = () => {
  // Check if we're on the home page
  if (router.currentRoute.value.path === "/") {
    // Scroll to categories section so users can browse all products by category
    setTimeout(() => {
      scrollToSection("categories");
    }, 100);
  } else {
    // Navigate to home and then scroll to categories
    router.push("/").then(() => {
      setTimeout(() => {
        scrollToSection("categories");
      }, 300);
    });
  }
};
</script>
