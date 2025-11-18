<template>
  <div class="space-y-4">
    <!-- Main Image -->
    <div
      class="relative aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden group cursor-zoom-in"
      @click="openLightbox"
    >
      <img
        :src="selectedImage || images[0]"
        :alt="`Product image ${currentIndex + 1}`"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div
        class="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors"
      ></div>
      <!-- Zoom Indicator -->
      <div
        class="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 dark:bg-gray-900/90 rounded-full p-2"
      >
        <MagnifyingGlassPlusIcon class="w-5 h-5 text-primary dark:text-gray-200" />
      </div>
    </div>

    <!-- Thumbnail Gallery -->
    <div class="grid grid-cols-4 gap-4">
      <button
        v-for="(image, index) in images"
        :key="index"
        @click="selectImage(image, index)"
        :class="[
          'relative aspect-square rounded-lg overflow-hidden border-2 transition-all',
          currentIndex === index
            ? 'border-accent ring-2 ring-accent/20'
            : 'border-transparent hover:border-gray-300 dark:hover:border-gray-700',
        ]"
      >
        <img
          :src="image"
          :alt="`Thumbnail ${index + 1}`"
          class="w-full h-full object-cover"
        />
        <div
          v-if="currentIndex === index"
          class="absolute inset-0 bg-accent/10"
        ></div>
      </button>
    </div>

    <!-- Lightbox Modal -->
    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="showLightbox"
        class="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
        @click="closeLightbox"
      >
      <button
        @click.stop="previousImage"
        class="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors"
      >
        <ChevronLeftIcon class="w-6 h-6 text-white" />
      </button>
      <button
        @click.stop="nextImage"
        class="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors"
      >
        <ChevronRightIcon class="w-6 h-6 text-white" />
      </button>
      <button
        @click="closeLightbox"
        class="absolute top-4 right-4 bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors"
      >
        <XMarkIcon class="w-6 h-6 text-white" />
      </button>
      <img
        :src="selectedImage || images[0]"
        :alt="`Product image ${currentIndex + 1}`"
        class="max-w-7xl max-h-[90vh] object-contain"
        @click.stop
      />
      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
        {{ currentIndex + 1 }} / {{ images.length }}
      </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import {
  MagnifyingGlassPlusIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
} from "@heroicons/vue/24/outline";

interface Props {
  images: string[];
}

const props = defineProps<Props>();

const selectedImage = ref<string>(props.images[0] || "");
const currentIndex = ref<number>(0);
const showLightbox = ref<boolean>(false);

const selectImage = (image: string, index: number) => {
  selectedImage.value = image;
  currentIndex.value = index;
};

const openLightbox = () => {
  showLightbox.value = true;
  document.body.style.overflow = "hidden";
};

const closeLightbox = () => {
  showLightbox.value = false;
  document.body.style.overflow = "";
};

const nextImage = () => {
  if (currentIndex.value < props.images.length - 1) {
    currentIndex.value++;
    selectedImage.value = props.images[currentIndex.value];
  } else {
    currentIndex.value = 0;
    selectedImage.value = props.images[0];
  }
};

const previousImage = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--;
    selectedImage.value = props.images[currentIndex.value];
  } else {
    currentIndex.value = props.images.length - 1;
    selectedImage.value = props.images[props.images.length - 1];
  }
};

// Keyboard navigation
const handleKeydown = (e: KeyboardEvent) => {
  if (!showLightbox.value) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") nextImage();
  if (e.key === "ArrowLeft") previousImage();
};

watch(showLightbox, (isOpen) => {
  if (isOpen) {
    window.addEventListener("keydown", handleKeydown);
  } else {
    window.removeEventListener("keydown", handleKeydown);
  }
});
</script>

