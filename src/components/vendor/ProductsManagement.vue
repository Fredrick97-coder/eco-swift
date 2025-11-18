<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-light text-primary dark:text-gray-100">
          Products Management
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mt-1">
          Manage your product catalog
        </p>
      </div>
      <button
        @click="handleAddProduct"
        class="flex items-center gap-2 bg-primary dark:bg-gray-800 text-light dark:text-gray-100 px-6 py-3 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
      >
        <PlusIcon class="w-5 h-5" />
        Add Product
      </button>
    </div>

    <!-- Filters -->
    <div
      class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4"
    >
      <div class="flex flex-wrap items-center gap-4">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search products..."
          class="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <select
          v-model="statusFilter"
          class="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="out-of-stock">Out of Stock</option>
        </select>
        <select
          v-model="sortBy"
          class="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="name">Name A-Z</option>
          <option value="price-high">Price: High to Low</option>
          <option value="price-low">Price: Low to High</option>
        </select>
      </div>
    </div>

    <!-- Products Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow"
      >
        <!-- Product Image -->
        <div class="relative aspect-square bg-gray-100 dark:bg-gray-700 overflow-hidden">
          <img
            v-if="product.images && product.images.length > 0"
            :src="product.images[0]"
            :alt="product.name"
            class="w-full h-full object-cover"
          />
          <div v-else class="absolute inset-0 flex items-center justify-center">
            <CubeIcon class="w-24 h-24 text-gray-300 dark:text-gray-600" />
          </div>
          <div class="absolute top-3 right-3 flex gap-2">
            <span
              v-if="product.badge"
              class="px-2 py-1 bg-accent text-primary text-xs font-medium rounded"
            >
              {{ product.badge }}
            </span>
            <span
              :class="[
                'px-2 py-1 text-xs font-medium rounded',
                product.stock > 0
                  ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300'
                  : 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300',
              ]"
            >
              {{ product.stock > 0 ? "In Stock" : "Out of Stock" }}
            </span>
          </div>
        </div>

        <!-- Product Info -->
        <div class="p-4">
          <h3
            class="font-medium text-primary dark:text-gray-100 mb-2 line-clamp-2"
          >
            {{ product.name }}
          </h3>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
            {{ product.description }}
          </p>
          <div class="flex items-center justify-between mb-4">
            <div>
              <span class="text-lg font-bold text-primary dark:text-gray-100">
                {{ formatPrice(product.price, product.currency) }}
              </span>
              <span
                v-if="product.originalPrice"
                class="text-sm text-gray-400 line-through ml-2"
              >
                {{ formatPrice(product.originalPrice, product.currency) }}
              </span>
            </div>
            <span class="text-sm text-gray-600 dark:text-gray-400">
              Stock: {{ product.stock }}
            </span>
          </div>
          <div class="flex gap-2">
            <button
              @click="handleEditProduct(product.id)"
              class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-primary dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm font-medium"
            >
              Edit
            </button>
            <button
              @click="handleDeleteProduct(product.id)"
              class="px-4 py-2 border border-red-300 dark:border-red-700 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-sm font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="filteredProducts.length === 0" class="text-center py-12">
      <CubeIcon
        class="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4"
      />
      <p class="text-gray-600 dark:text-gray-400 mb-4">No products found</p>
      <button
        @click="handleAddProduct"
        class="text-accent hover:text-accent/80 font-medium"
      >
        Add your first product
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useQuery, useMutation } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import { PlusIcon, CubeIcon } from "@heroicons/vue/24/outline";
import { useToastStore } from "@/stores/toast";
import { useModalStore } from "@/stores/modal";
import { useAuthStore } from "@/stores/auth";
import { useProductSubscriptions } from "@/composables/useProductSubscriptions";
import { formatPrice } from "@/utils/price";

const toastStore = useToastStore();
const modalStore = useModalStore();
const authStore = useAuthStore();

// GraphQL Queries
const VENDOR_PRODUCTS_QUERY = gql`
  query VendorProducts($limit: Int, $offset: Int, $vendorId: ID) {
    products(limit: $limit, offset: $offset, vendorId: $vendorId) {
      id
      name
      description
      price
      originalPrice
      currency
      images
      stock
      sku
      sizes
      colors {
        name
        value
      }
      badge
      rating
      reviewCount
      features
      isFeatured
      category {
        id
        name
        slug
      }
      vendor {
        id
        name
      }
      createdAt
      updatedAt
    }
  }
`;

const DELETE_PRODUCT_MUTATION = gql`
  mutation DeleteProduct($id: ID!) {
    deleteProduct(id: $id)
  }
`;

// Fetch products - filter by current vendor
const vendorId = computed(() => authStore.user?.id || null);
const variables = computed(() => ({
  limit: 100,
  offset: 0,
  vendorId: vendorId.value,
}));
const enabled = computed(() => !!vendorId.value);
const { result: productsResult, refetch: refetchProducts } = useQuery(
  VENDOR_PRODUCTS_QUERY,
  variables,
  {
    fetchPolicy: "cache-and-network",
    enabled,
  }
);

const { mutate: deleteProductMutation } = useMutation(DELETE_PRODUCT_MUTATION);

// Computed products from query result
const products = computed(() => {
  if (!productsResult.value) return [];
  return productsResult.value.products || [];
});

const searchQuery = ref("");
const statusFilter = ref("all");
const sortBy = ref("newest");

const filteredProducts = computed(() => {
  let filtered = [...products.value];

  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );
  }

  // Status filter
  if (statusFilter.value !== "all") {
    if (statusFilter.value === "out-of-stock") {
      filtered = filtered.filter((p) => p.stock === 0);
    } else if (statusFilter.value === "active") {
      filtered = filtered.filter((p) => p.stock > 0);
    }
  }

  // Sort
  filtered.sort((a, b) => {
    switch (sortBy.value) {
      case "newest":
        return new Date(b.createdAt || b.updatedAt || 0).getTime() - new Date(a.createdAt || a.updatedAt || 0).getTime();
      case "oldest":
        return new Date(a.createdAt || a.updatedAt || 0).getTime() - new Date(b.createdAt || b.updatedAt || 0).getTime();
      case "name":
        return a.name.localeCompare(b.name);
      case "price-high":
        return b.price - a.price;
      case "price-low":
        return a.price - b.price;
      default:
        return 0;
    }
  });

  return filtered;
});

const handleAddProduct = () => {
  modalStore.openProductForm();
};

const handleEditProduct = (id: string) => {
  const product = products.value.find((p: { id: string }) => p.id === id);
  if (product) {
    modalStore.openProductForm(product);
  }
};

const handleDeleteProduct = async (id: string) => {
  const product = products.value.find((p: { id: string }) => p.id === id);
  if (product) {
    try {
      await deleteProductMutation({ id });
      toastStore.success("Product deleted successfully");
      refetchProducts();
    } catch (error: any) {
      toastStore.error(error.message || "Failed to delete product");
    }
  }
};

// Expose refetch function for parent components
defineExpose({
  refetchProducts,
});

// Set up real-time subscriptions
useProductSubscriptions(
  (_product) => {
    // Product created - refetch list
    refetchProducts();
  },
  (_product) => {
    // Product updated - refetch list
    refetchProducts();
  },
  (_product) => {
    // Product deleted - refetch list
    refetchProducts();
  }
);

onMounted(() => {
  // Refetch products when component mounts
  if (vendorId.value) {
    refetchProducts();
  }
});
</script>
