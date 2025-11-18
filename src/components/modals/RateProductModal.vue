<template>
  <Transition
    enter-active-class="transition-opacity duration-300"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-300"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      @click.self="close"
    >
      <div
        class="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-md w-full p-6"
        @click.stop
      >
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-light text-primary dark:text-gray-100">
            Rate Product
          </h3>
          <button
            @click="close"
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <XMarkIcon class="w-6 h-6" />
          </button>
        </div>

        <!-- Product Info -->
        <div v-if="product" class="mb-6">
          <div class="flex items-center gap-4 mb-4">
            <div
              v-if="product.image"
              class="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0"
            >
              <img
                :src="product.image"
                :alt="product.name"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="flex-1">
              <h4 class="font-medium text-primary dark:text-gray-100">
                {{ product.name }}
              </h4>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                Order: {{ orderNumber }}
              </p>
            </div>
          </div>
        </div>

        <!-- Rating Stars -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-primary dark:text-gray-100 mb-3">
            Your Rating
          </label>
          <div class="flex gap-2">
            <button
              v-for="star in 5"
              :key="star"
              @click="selectedRating = star"
              class="focus:outline-none transition-transform hover:scale-110"
            >
              <StarIcon
                :class="[
                  'w-8 h-8',
                  star <= selectedRating
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300 dark:text-gray-600',
                ]"
              />
            </button>
          </div>
          <p v-if="selectedRating > 0" class="text-sm text-gray-600 dark:text-gray-400 mt-2">
            {{ ratingLabels[selectedRating - 1] }}
          </p>
        </div>

        <!-- Comment -->
        <div class="mb-6">
          <label
            for="comment"
            class="block text-sm font-medium text-primary dark:text-gray-100 mb-2"
          >
            Your Review (Optional)
          </label>
          <textarea
            id="comment"
            v-model="comment"
            rows="4"
            placeholder="Share your experience with this product..."
            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent resize-none"
          ></textarea>
        </div>

        <!-- Actions -->
        <div class="flex gap-3">
          <button
            @click="close"
            class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-primary dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button
            @click="handleSubmit"
            :disabled="selectedRating === 0 || isSubmitting"
            class="flex-1 px-4 py-2 bg-accent text-primary rounded-lg font-medium hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="!isSubmitting">Submit Review</span>
            <span v-else class="flex items-center justify-center gap-2">
              <div class="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              Submitting...
            </span>
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import { useMutation } from "@vue/apollo-composable";
import { gql } from "@apollo/client/core";
import { XMarkIcon, StarIcon } from "@heroicons/vue/24/outline";
import { useToastStore } from "@/stores/toast";

interface Props {
  isOpen: boolean;
  productId: string;
  productName: string;
  productImage?: string;
  orderId: string;
  orderNumber: string;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  close: [];
  submitted: [];
}>();

const toastStore = useToastStore();

const selectedRating = ref(0);
const comment = ref("");

const ratingLabels = [
  "Poor",
  "Fair",
  "Good",
  "Very Good",
  "Excellent",
];

const product = computed(() => ({
  name: props.productName,
  image: props.productImage,
}));

const CREATE_REVIEW_MUTATION = gql`
  mutation CreateReview($input: CreateReviewInput!) {
    createReview(input: $input) {
      id
      product {
        id
        rating
        reviewCount
      }
      rating
      comment
    }
  }
`;

const { mutate: createReview, loading: isSubmitting } = useMutation(
  CREATE_REVIEW_MUTATION
);

const handleSubmit = async () => {
  if (selectedRating.value === 0) {
    toastStore.error("Please select a rating");
    return;
  }

  try {
    await createReview({
      input: {
        productId: props.productId,
        orderId: props.orderId,
        rating: selectedRating.value,
        comment: comment.value.trim() || undefined,
      },
    });

    toastStore.success("Thank you for your review!");
    emit("submitted");
    close();
  } catch (error: any) {
    toastStore.error(error.message || "Failed to submit review. Please try again.");
  }
};

const close = () => {
  emit("close");
  selectedRating.value = 0;
  comment.value = "";
};

watch(
  () => props.isOpen,
  (isOpen) => {
    if (!isOpen) {
      selectedRating.value = 0;
      comment.value = "";
    }
  }
);
</script>

