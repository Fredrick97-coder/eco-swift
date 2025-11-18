<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 pt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Breadcrumb Skeleton -->
      <div class="mb-8 flex items-center space-x-2">
        <Skeleton width="w-16" height="h-4" />
        <Skeleton width="w-4" height="h-4" />
        <Skeleton width="w-24" height="h-4" />
        <Skeleton width="w-4" height="h-4" />
        <Skeleton width="w-32" height="h-4" />
      </div>

      <!-- Main Product Section -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <!-- Image Gallery Skeleton -->
        <div>
          <Skeleton width="w-full" height="h-[600px]" className="mb-4 rounded-lg" />
          <div class="grid grid-cols-4 gap-2">
            <Skeleton width="w-full" height="h-20" className="rounded-lg" />
            <Skeleton width="w-full" height="h-20" className="rounded-lg" />
            <Skeleton width="w-full" height="h-20" className="rounded-lg" />
            <Skeleton width="w-full" height="h-20" className="rounded-lg" />
          </div>
        </div>

        <!-- Product Info Skeleton -->
        <div class="space-y-6">
          <div>
            <Skeleton width="w-3/4" height="h-10" className="mb-2" />
            <Skeleton width="w-32" height="h-5" />
          </div>

          <!-- Price Skeleton -->
          <div class="flex items-baseline gap-4">
            <Skeleton width="w-32" height="h-8" />
            <Skeleton width="w-24" height="h-6" />
            <Skeleton width="w-20" height="h-6" className="rounded-full" />
          </div>

          <!-- Rating Skeleton -->
          <div class="flex items-center gap-2">
            <Skeleton width="w-24" height="h-5" />
            <Skeleton width="w-32" height="h-4" />
          </div>

          <!-- Description Skeleton -->
          <div class="space-y-2">
            <Skeleton width="w-full" height="h-4" />
            <Skeleton width="w-full" height="h-4" />
            <Skeleton width="w-5/6" height="h-4" />
          </div>

          <!-- Size Selector Skeleton -->
          <div>
            <Skeleton width="w-24" height="h-5" className="mb-3" />
            <div class="flex flex-wrap gap-3">
              <Skeleton width="w-16" height="h-10" className="rounded-lg" />
              <Skeleton width="w-16" height="h-10" className="rounded-lg" />
              <Skeleton width="w-16" height="h-10" className="rounded-lg" />
              <Skeleton width="w-16" height="h-10" className="rounded-lg" />
            </div>
          </div>

          <!-- Color Selector Skeleton -->
          <div>
            <Skeleton width="w-24" height="h-5" className="mb-3" />
            <div class="flex gap-3">
              <Skeleton width="w-12" height="h-12" className="rounded-full" />
              <Skeleton width="w-12" height="h-12" className="rounded-full" />
              <Skeleton width="w-12" height="h-12" className="rounded-full" />
            </div>
          </div>

          <!-- Quantity & Add to Cart Skeleton -->
          <div class="flex gap-4">
            <div class="flex items-center gap-2">
              <Skeleton width="w-10" height="h-10" className="rounded-lg" />
              <Skeleton width="w-16" height="h-10" />
              <Skeleton width="w-10" height="h-10" className="rounded-lg" />
            </div>
            <Skeleton width="flex-1" height="h-12" className="rounded-lg" />
            <Skeleton width="w-12" height="h-12" className="rounded-lg" />
          </div>

          <!-- Features Skeleton -->
          <div class="space-y-3 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div class="flex items-center gap-3">
              <Skeleton width="w-5" height="h-5" />
              <Skeleton width="w-48" height="h-4" />
            </div>
            <div class="flex items-center gap-3">
              <Skeleton width="w-5" height="h-5" />
              <Skeleton width="w-48" height="h-4" />
            </div>
            <div class="flex items-center gap-3">
              <Skeleton width="w-5" height="h-5" />
              <Skeleton width="w-48" height="h-4" />
            </div>
          </div>
        </div>
      </div>

      <!-- Related Products Skeleton -->
      <div class="mb-16">
        <Skeleton width="w-48" height="h-8" className="mb-8" />
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ProductCardSkeleton v-for="i in 4" :key="i" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Skeleton from "./Skeleton.vue";
import ProductCardSkeleton from "./ProductCardSkeleton.vue";
</script>

