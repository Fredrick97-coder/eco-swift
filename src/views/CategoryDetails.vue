<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <Header />

    <!-- Category Header -->
    <div
      class="bg-gradient-to-r from-primary to-secondary dark:from-gray-800 dark:to-gray-900 text-light dark:text-gray-100 py-20"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav class="text-sm text-light/80 dark:text-gray-400 mb-4">
          <span>Home</span>
          <span class="mx-2">/</span>
          <span>Categories</span>
          <span class="mx-2">/</span>
          <span class="text-light dark:text-gray-100">{{ categoryName }}</span>
        </nav>
        <h1
          class="text-4xl sm:text-5xl font-extrabold mb-4 text-light dark:text-gray-100"
        >
          {{ categoryName }}
        </h1>
        <p class="text-lg text-light/90 dark:text-gray-300 max-w-2xl">
          {{ categoryDescription }}
        </p>
      </div>
    </div>

    <!-- Filters -->
    <ProductFilters
      @filter-change="handleFilterChange"
      @sort-change="handleSortChange"
      @price-change="handlePriceChange"
      @rating-change="handleRatingChange"
    />

    <!-- Products Grid -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Featured Product (Randomly placed) -->
      <div v-if="featuredProduct" class="mb-12">
        <FeaturedProductCard
          :product="featuredProduct"
          @add-to-cart="handleAddToCart"
          @view-details="handleViewDetails"
        />
      </div>

      <!-- Loading State -->
      <div
        v-if="productsLoading || categoryLoading"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 auto-rows-fr gap-6"
      >
        <ProductCardSkeleton
          v-for="i in 8"
          :key="i"
          :variant="i === 1 ? 'large' : i <= 3 ? 'medium' : 'small'"
        />
      </div>

      <!-- Masonry/Grid Layout with Random Sizing -->
      <div
        v-else
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 auto-rows-fr gap-6"
      >
        <ProductCard
          v-for="product in displayedProducts"
          :key="product.id"
          :product="product"
          :variant="getRandomVariant(product.id)"
          :size="getRandomSize(product.id)"
          @add-to-cart="handleAddToCart"
          @view-details="handleViewDetails"
        />
      </div>

      <!-- Load More -->
      <div
        v-if="displayedProductsCount < filteredProducts.length"
        class="text-center mt-12"
      >
        <button @click="loadMore" class="btn-primary text-lg px-8 py-3">
          Load More Products ({{
            filteredProducts.length - displayedProductsCount
          }}
          remaining)
        </button>
      </div>

      <!-- Empty State -->
      <div
        v-if="filteredProducts.length === 0 && allProducts.length > 0"
        class="text-center py-12"
      >
        <p class="text-gray-600 dark:text-gray-400 text-lg">
          No products match your filters. Try adjusting your search criteria.
        </p>
      </div>

      <!-- No Products State -->
      <div v-if="allProducts.length === 0" class="text-center py-12">
        <p class="text-gray-600 dark:text-gray-400 text-lg">
          No products found in this category.
        </p>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useQuery } from "@vue/apollo-composable";
import { CATEGORY_BY_SLUG_QUERY } from "@/graphql/operations/category.queries";
import { PRODUCTS_QUERY } from "@/graphql/operations/product.queries";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { useModalStore } from "@/stores/modal";
import Header from "@/components/ui/Header.vue";
import Footer from "@/components/ui/Footer.vue";
import ProductFilters from "@/components/ui/ProductFilters.vue";
import ProductCard from "@/components/ui/ProductCard.vue";
import ProductCardSkeleton from "@/components/ui/ProductCardSkeleton.vue";
import FeaturedProductCard from "@/components/ui/FeaturedProductCard.vue";
import type { Product } from "@/components/ui/ProductCard.vue";

const route = useRoute();
const router = useRouter();
const cartStore = useCartStore();
const wishlistStore = useWishlistStore();
const modalStore = useModalStore();

const categoryName = ref("Eco Products");
const categoryDescription = ref(
  "Discover our curated collection of sustainable and eco-friendly products"
);

// Get category slug from route
const categorySlug = computed(() => route.params.slug as string);

// Variables for category query
const categoryVariables = computed(() => ({
  slug: categorySlug.value,
}));

const categoryEnabled = computed(() => !!categorySlug.value);

// Fetch category data
const { result: categoryResult, loading: categoryLoading } = useQuery(
  CATEGORY_BY_SLUG_QUERY,
  categoryVariables,
  {
    enabled: categoryEnabled,
    fetchPolicy: "cache-and-network",
  }
);

// Watch for category data and update local state
watch(categoryResult, (result) => {
  if (result?.categoryBySlug) {
    categoryName.value = result.categoryBySlug.name;
    categoryDescription.value =
      result.categoryBySlug.description || categoryDescription.value;
  }
});

// Get category ID from result
const categoryId = computed(() => categoryResult.value?.categoryBySlug?.id);

// Variables for products query
const productsVariables = computed(() => ({
  categoryId: categoryId.value,
  limit: 100,
  offset: 0,
}));

const productsEnabled = computed(() => !!categoryId.value);

// Fetch products for this category
const { result: productsResult, loading: productsLoading, refetch: refetchProducts } = useQuery(
  PRODUCTS_QUERY,
  productsVariables,
  {
    enabled: productsEnabled,
    fetchPolicy: "cache-and-network",
  }
);

// Transform GraphQL products to ProductCard format
const allProducts = computed<Product[]>(() => {
  if (!productsResult.value?.products) return [];

  return productsResult.value.products.map((p: any) => ({
    id: p.id,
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

const displayedProductsCount = ref(12);
const activeFilters = ref<string[]>([]);
const sortBy = ref("newest");
const priceRange = ref({ min: 0, max: 10000 }); // Increased max to 10000
const minRating = ref(0);

// Get featured product (only show if product has isFeatured: true)
const featuredProduct = computed(() => {
  // Check if any products are marked as featured (isFeatured: true)
  const products = productsResult.value?.products || [];
  const featuredProducts = products.filter((p: any) => p.isFeatured === true);

  if (featuredProducts.length > 0) {
    // Return the first featured product
    const featured = featuredProducts[0];
    return {
      id: featured.id,
      name: featured.name,
      description: featured.description || "",
      price: featured.price,
      originalPrice: featured.originalPrice,
      currency: featured.currency,
      badge: featured.badge || undefined,
      image:
        featured.images && featured.images.length > 0
          ? featured.images[0]
          : undefined,
      images: featured.images || [],
    };
  }

  // If no products are marked as featured, don't show featured card
  return null;
});

// Filter ALL products first (not just displayed ones)
const filteredProducts = computed(() => {
  let filtered = [...allProducts.value];

  // Exclude featured product from grid
  if (featuredProduct.value) {
    filtered = filtered.filter((p) => p.id !== featuredProduct.value!.id);
  }

  // Apply filters
  if (activeFilters.value.length > 0) {
    filtered = filtered.filter((product) => {
      if (
        activeFilters.value.includes("bestseller") &&
        product.badge === "Bestseller"
      )
        return true;
      if (activeFilters.value.includes("new") && product.badge === "New")
        return true;
      if (activeFilters.value.includes("sale") && product.originalPrice)
        return true;
      if (activeFilters.value.includes("eco") && product.badge === "Eco")
        return true;
      return false;
    });
  }

  // Apply price range
  filtered = filtered.filter(
    (product) =>
      product.price >= priceRange.value.min &&
      product.price <= priceRange.value.max
  );

  // Apply sorting
  if (sortBy.value === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy.value === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy.value === "newest") {
    filtered.sort((a, b) => (b.id as number) - (a.id as number));
  }

  return filtered;
});

// Display only a slice of filtered products for pagination
const displayedProducts = computed(() => {
  return filteredProducts.value.slice(0, displayedProductsCount.value);
});

// Get random variant for each product (consistent based on ID)
const getRandomVariant = (id: string | number): "medium" | "small" => {
  const variants: ("medium" | "small")[] = ["medium", "small"];
  // Convert to number for modulo operation (use string hash if it's a string)
  const numId =
    typeof id === "string"
      ? id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)
      : id;
  return variants[numId % variants.length];
};

// Get random size class for variety - creates masonry effect
const getRandomSize = (id: string | number): string => {
  const sizes = [
    "",
    "",
    "lg:col-span-2",
    "",
    "lg:row-span-2",
    "",
    "lg:col-span-2",
  ];
  // Convert to number for modulo operation (use string hash if it's a string)
  const numId =
    typeof id === "string"
      ? id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)
      : id;
  return sizes[numId % sizes.length];
};

const handleFilterChange = (filters: string[]) => {
  activeFilters.value = filters;
};

const handleSortChange = (sort: string) => {
  sortBy.value = sort;
};

const handlePriceChange = (range: { min: number; max: number }) => {
  priceRange.value = range;
};

const handleRatingChange = (rating: number) => {
  minRating.value = rating;
};

const handleAddToCart = (productId: string | number) => {
  const product = allProducts.value.find((p) => p.id === productId);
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

const handleViewDetails = (productId: string | number) => {
  router.push(`/product/${productId}`);
};

const loadMore = () => {
  // Increase the number of displayed products
  displayedProductsCount.value += 8;
};

// Watch for route changes to refetch data
watch(
  () => route.params.slug,
  () => {
    if (categorySlug.value) {
      refetchProducts();
    }
  }
);

// Load stores from localStorage on mount
onMounted(() => {
  wishlistStore.loadFromLocalStorage();
  cartStore.loadFromLocalStorage();
});
</script>
