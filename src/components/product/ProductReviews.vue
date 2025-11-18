<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-light text-primary dark:text-gray-100 mb-2">
          Customer Reviews
        </h2>
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-2">
            <div class="flex items-center">
              <StarIcon
                v-for="star in 5"
                :key="star"
                :class="[
                  'w-5 h-5',
                  star <= Math.round(averageRating)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300 dark:text-gray-600',
                ]"
              />
            </div>
            <span class="text-lg font-medium text-primary dark:text-gray-100 ml-2">
              {{ averageRating.toFixed(1) }}
            </span>
          </div>
          <span class="text-gray-600 dark:text-gray-400">
            ({{ reviews.length }} {{ reviews.length === 1 ? 'review' : 'reviews' }})
          </span>
        </div>
      </div>
    </div>

    <!-- Reviews List -->
    <div v-if="reviews.length > 0" class="space-y-6">
      <div
        v-for="review in reviews"
        :key="review.id"
        class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6"
      >
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center text-light dark:text-gray-100 font-bold">
              {{ review.user?.name?.charAt(0)?.toUpperCase() || 'U' }}
            </div>
            <div>
              <p class="font-medium text-primary dark:text-gray-100">
                {{ review.user?.name || 'Anonymous' }}
              </p>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                {{ formatDate(review.createdAt) }}
              </p>
            </div>
          </div>
          <div class="flex items-center gap-1">
            <StarIcon
              v-for="star in 5"
              :key="star"
              :class="[
                'w-5 h-5',
                star <= review.rating
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-gray-300 dark:text-gray-600',
              ]"
            />
          </div>
        </div>
        <p v-if="review.comment" class="text-gray-700 dark:text-gray-300 leading-relaxed">
          {{ review.comment }}
        </p>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      <StarIcon class="w-16 h-16 mx-auto text-gray-300 dark:text-gray-700 mb-4" />
      <p class="text-gray-600 dark:text-gray-400">
        No reviews yet. Be the first to review this product!
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useQuery } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import { StarIcon } from "@heroicons/vue/24/outline";

interface Props {
  productId: string;
  productRating?: number;
  productReviewCount?: number;
}

const props = defineProps<Props>();

// GraphQL Query for Reviews
const REVIEWS_QUERY = gql`
  query Reviews($productId: ID!, $limit: Int, $offset: Int) {
    reviews(productId: $productId, limit: $limit, offset: $offset) {
      id
      user {
        id
        name
        email
      }
      rating
      comment
      createdAt
      updatedAt
    }
  }
`;

const { result: reviewsResult } = useQuery(
  REVIEWS_QUERY,
  () => ({
    productId: props.productId,
    limit: 50,
    offset: 0,
  }),
  {
    fetchPolicy: "cache-and-network",
  }
);

const reviews = computed(() => reviewsResult.value?.reviews || []);

const averageRating = computed(() => {
  if (props.productRating !== undefined) {
    return props.productRating;
  }
  if (reviews.value.length === 0) return 0;
  const total = reviews.value.reduce((sum: number, review: any) => sum + review.rating, 0);
  return total / reviews.value.length;
});

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};
</script>

