<template>
  <div class="border-t border-gray-200 dark:border-gray-800 pt-16">
    <h2 class="text-3xl font-light text-primary dark:text-gray-100 mb-8">
      Related Products
    </h2>
    <div v-if="relatedProducts.length > 0" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <ProductCard
        v-for="product in relatedProducts"
        :key="product.id"
        :product="product"
        variant="small"
        @view-details="handleViewDetails"
        @add-to-cart="handleAddToCart"
        @wishlist="handleWishlist"
      />
    </div>
    <div v-else class="text-center py-8">
      <p class="text-gray-600 dark:text-gray-400">No related products found</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useQuery } from "@vue/apollo-composable";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { useModalStore } from "@/stores/modal";
import { useToastStore } from "@/stores/toast";
import ProductCard from "@/components/ui/ProductCard.vue";
import type { Product } from "@/components/ui/ProductCard.vue";
import { RELATED_PRODUCTS_QUERY } from "@/graphql/operations/product.queries";

interface Props {
  productId?: string;
  categoryId?: string;
}

const props = defineProps<Props>();
const router = useRouter();
const cartStore = useCartStore();
const wishlistStore = useWishlistStore();
const modalStore = useModalStore();
const toastStore = useToastStore();


// Make query variables reactive
const queryVariables = computed(() => ({
  productId: props.productId || "",
  limit: 4,
}));

const queryEnabled = computed(() => !!props.productId);

const { result: relatedProductsResult } = useQuery(
  RELATED_PRODUCTS_QUERY,
  queryVariables,
  {
    fetchPolicy: "cache-and-network",
    enabled: queryEnabled,
  }
);

// Transform GraphQL products to ProductCard format
const relatedProducts = computed<Product[]>(() => {
  if (!relatedProductsResult.value?.relatedProducts) return [];
  
  return relatedProductsResult.value.relatedProducts.map((p: any) => ({
    id: p.id, // Keep as string (MongoDB ObjectId)
    name: p.name,
    description: p.description || "",
    price: p.price,
    originalPrice: p.originalPrice,
    currency: p.currency,
    badge: p.badge || undefined,
    image: p.images && p.images.length > 0 ? p.images[0] : undefined,
    sizes: p.sizes || [],
    category: p.category ? {
      name: p.category.name,
      slug: p.category.slug,
    } : undefined,
  }));
});

const handleViewDetails = (productId: string | number) => {
  router.push(`/product/${productId}`);
};

const handleAddToCart = (productId: string | number) => {
  const product = relatedProducts.value.find((p) => p.id === productId);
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

    toastStore.success("Product added to cart");
  }
};

const handleWishlist = (productId: string | number) => {
  const product = relatedProducts.value.find((p) => p.id === productId);
  if (product) {
    const wasInWishlist = wishlistStore.isInWishlist(product.id);
    wishlistStore.toggleItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image || "",
    });

    if (wasInWishlist) {
      toastStore.success("Removed from wishlist");
    } else {
      toastStore.success("Added to wishlist");
    }
  }
};
</script>

