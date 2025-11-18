<template>
  <div
    class="relative text-light h-[70vh] sm:h-[75vh] md:h-[80vh] lg:h-[85vh] min-h-[500px] sm:min-h-[550px] md:min-h-[600px] bg-cover bg-center bg-no-repeat overflow-hidden"
    :style="{ backgroundImage: `url(${backgroundImage})` }"
  >
    <!-- Gradient Overlay -->
    <div
      class="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent"
    ></div>
    <div
      class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary/40"
    ></div>

    <!-- Content -->
    <div
      class="relative z-10 max-w-7xl mx-auto h-full flex items-center px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
    >
      <div class="w-full lg:w-2/3">
        <div class="space-y-4 sm:space-y-5 md:space-y-6 animate-fade-in-up">
          <!-- Badge -->
          <div
            class="inline-flex items-center gap-1.5 sm:gap-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-accent text-xs sm:text-sm font-medium"
          >
            <SparklesIcon class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Sustainable Shopping</span>
          </div>

          <!-- Main Heading -->
          <h1
            class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-light leading-tight sm:leading-tight"
          >
            Shop
            <span class="block text-accent">Sustainably</span>
            <span class="block">Live Better</span>
          </h1>

          <!-- Description -->
          <p
            class="text-base sm:text-lg md:text-xl lg:text-2xl text-light/90 max-w-2xl leading-relaxed"
          >
            Discover eco-friendly products that make a difference.
            <span class="text-accent font-semibold">Fast delivery</span>,
            <span class="text-accent font-semibold">carbon-neutral</span>, and
            <span class="text-accent font-semibold">100% sustainable</span>.
          </p>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
            <button
              @click="handleShopNow"
              class="group relative bg-accent text-primary font-bold py-3 px-6 sm:py-3.5 sm:px-8 md:py-4 md:px-10 rounded-lg text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-accent/50 overflow-hidden"
            >
              <span class="relative z-10 flex items-center justify-center gap-2">
                Shop Now
                <ArrowRightIcon
                  class="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
              <span
                class="absolute inset-0 bg-light opacity-0 group-hover:opacity-20 transition-opacity duration-300"
              ></span>
            </button>
            <button
              @click="handleLearnMore"
              class="group bg-white/10 backdrop-blur-sm border-2 border-light/50 text-light font-semibold py-3 px-6 sm:py-3.5 sm:px-8 md:py-4 md:px-10 rounded-lg text-base sm:text-lg transition-all duration-300 hover:bg-white/20 hover:border-light hover:scale-105"
            >
              Learn More
            </button>
          </div>

          <!-- Features -->
          <div class="flex flex-wrap gap-4 sm:gap-5 md:gap-6 pt-4 sm:pt-6 md:pt-8 text-light/80">
            <div class="flex items-center gap-1.5 sm:gap-2">
              <CheckCircleIcon class="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
              <span class="text-xs sm:text-sm">Free Shipping</span>
            </div>
            <div class="flex items-center gap-1.5 sm:gap-2">
              <CheckCircleIcon class="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
              <span class="text-xs sm:text-sm">Carbon Neutral</span>
            </div>
            <div class="flex items-center gap-1.5 sm:gap-2">
              <CheckCircleIcon class="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
              <span class="text-xs sm:text-sm">Eco Certified</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Animated Product Showcase (Right Side) -->
      <div
        class="hidden lg:flex w-1/3 h-full items-center justify-center relative"
      >
        <div class="relative w-full h-full flex items-center justify-center">
          <!-- Floating Product Cards -->
          <div
            class="absolute floating-card-1 bg-white/10 backdrop-blur-md border border-light/20 rounded-2xl p-4 shadow-2xl"
          >
            <div
              class="w-32 h-32 bg-gradient-to-br from-accent/30 to-accent/10 rounded-xl flex items-center justify-center mb-3"
            >
              <img
                src="@/assets/images/kick-1.jpg"
                alt="Eco Products"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="text-center">
              <p class="text-light text-sm font-semibold">Eco Products</p>
              <p class="text-light/70 text-xs">100% Natural</p>
            </div>
          </div>

          <div
            class="absolute floating-card-2 bg-white/10 backdrop-blur-md border border-light/20 rounded-2xl p-4 shadow-2xl"
          >
            <div
              class="w-32 h-32 bg-gradient-to-br from-accent/30 to-accent/10 rounded-xl flex items-center justify-center mb-3"
            >
              <TruckIcon class="w-16 h-16 text-accent" />
            </div>
            <div class="text-center">
              <p class="text-light text-sm font-semibold">Fast Delivery</p>
              <p class="text-light/70 text-xs">Carbon Neutral</p>
            </div>
          </div>

          <div
            class="absolute floating-card-3 bg-white/10 backdrop-blur-md border border-light/20 rounded-2xl p-4 shadow-2xl"
          >
            <div
              class="w-32 h-32 bg-gradient-to-br from-accent/30 to-accent/10 rounded-xl flex items-center justify-center mb-3"
            >
              <ShieldCheckIcon class="w-16 h-16 text-accent" />
            </div>
            <div class="text-center">
              <p class="text-light text-sm font-semibold">Certified</p>
              <p class="text-light/70 text-xs">Eco Friendly</p>
            </div>
          </div>

          <!-- Floating Eco Icons -->
          <div class="absolute floating-icon-1">
            <div
              class="w-12 h-12 bg-accent/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-accent/30"
            >
              <ArrowPathIcon class="w-6 h-6 text-accent" />
            </div>
          </div>

          <div class="absolute floating-icon-2">
            <div
              class="w-12 h-12 bg-accent/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-accent/30"
            >
              <SparklesIcon class="w-6 h-6 text-accent" />
            </div>
          </div>

          <div class="absolute floating-icon-3">
            <div
              class="w-12 h-12 bg-accent/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-accent/30"
            >
              <GlobeAltIcon class="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Decorative Elements -->
    <!-- <div
      class="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"
    ></div> -->
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import backgroundImage from "@/assets/background.jpg";
import {
  SparklesIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  TruckIcon,
  ShieldCheckIcon,
  ArrowPathIcon,
  GlobeAltIcon,
} from "@heroicons/vue/24/solid";

const router = useRouter();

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

const handleShopNow = () => {
  // Check if we're on the home page
  if (router.currentRoute.value.path === "/") {
    // Scroll to products section
    setTimeout(() => {
      scrollToSection("products");
    }, 100);
  } else {
    // Navigate to home and then scroll
    router.push("/").then(() => {
      setTimeout(() => {
        scrollToSection("products");
      }, 300);
    });
  }
};

const handleLearnMore = () => {
  // Check if we're on the home page
  if (router.currentRoute.value.path === "/") {
    // Scroll to benefits section
    setTimeout(() => {
      scrollToSection("benefits");
    }, 100);
  } else {
    // Navigate to home and then scroll
    router.push("/").then(() => {
      setTimeout(() => {
        scrollToSection("benefits");
      }, 300);
    });
  }
};

onMounted(() => {
  // Add any initialization logic here
});
</script>

<style scoped>
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float-1 {
  0%,
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    transform: translate(20px, -30px) rotate(5deg);
  }
  66% {
    transform: translate(-15px, 20px) rotate(-5deg);
  }
}

@keyframes float-2 {
  0%,
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    transform: translate(-25px, 25px) rotate(-5deg);
  }
  66% {
    transform: translate(20px, -20px) rotate(5deg);
  }
}

@keyframes float-3 {
  0%,
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
  50% {
    transform: translate(15px, -25px) rotate(3deg);
  }
}

@keyframes float-icon-1 {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.7;
  }
  50% {
    transform: translate(30px, -40px) scale(1.1);
    opacity: 1;
  }
}

@keyframes float-icon-2 {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.7;
  }
  50% {
    transform: translate(-35px, 35px) scale(1.1);
    opacity: 1;
  }
}

@keyframes float-icon-3 {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.7;
  }
  50% {
    transform: translate(25px, 30px) scale(1.1);
    opacity: 1;
  }
}

.animate-fade-in-up {
  animation: fade-in-up 0.8s ease-out;
}

.floating-card-1 {
  top: 10%;
  left: 10%;
  animation: float-1 8s ease-in-out infinite;
  animation-delay: 0s;
}

.floating-card-2 {
  top: 50%;
  right: 10%;
  animation: float-2 10s ease-in-out infinite;
  animation-delay: 1s;
}

.floating-card-3 {
  bottom: 15%;
  left: 20%;
  animation: float-3 9s ease-in-out infinite;
  animation-delay: 2s;
}

.floating-icon-1 {
  top: 20%;
  right: 20%;
  animation: float-icon-1 6s ease-in-out infinite;
  animation-delay: 0.5s;
}

.floating-icon-2 {
  top: 60%;
  left: 15%;
  animation: float-icon-2 7s ease-in-out infinite;
  animation-delay: 1.5s;
}

.floating-icon-3 {
  bottom: 25%;
  right: 25%;
  animation: float-icon-3 8s ease-in-out infinite;
  animation-delay: 2.5s;
}
</style>
