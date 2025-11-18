<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 pt-20">
    <Header />
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Page Header -->
      <div class="text-center mb-12">
        <h1 class="text-4xl sm:text-5xl font-bold text-primary dark:text-gray-100 mb-4">
          Shipping Information
        </h1>
        <p class="text-lg text-gray-600 dark:text-gray-400">
          Everything you need to know about our shipping policies
        </p>
      </div>

      <!-- Shipping Options -->
      <div class="space-y-8 mb-12">
        <section class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <h2 class="text-2xl font-semibold text-primary dark:text-gray-100 mb-4 flex items-center gap-2">
            <TruckIcon class="w-6 h-6 text-accent" />
            Shipping Options
          </h2>
          <div class="space-y-4">
            <div class="border-l-4 border-accent pl-4">
              <h3 class="font-semibold text-primary dark:text-gray-100 mb-2">
                Free Standard Shipping
              </h3>
              <p class="text-gray-600 dark:text-gray-300 mb-2">
                Available on orders over $50. Delivery within 5-7 business days.
              </p>
              <p class="text-sm text-gray-500 dark:text-gray-400">
                All standard shipping is carbon-neutral at no extra cost.
              </p>
            </div>
            <div class="border-l-4 border-primary dark:border-accent pl-4">
              <h3 class="font-semibold text-primary dark:text-gray-100 mb-2">
                Express Shipping
              </h3>
              <p class="text-gray-600 dark:text-gray-300 mb-2">
                $15.99 - Delivery within 2-3 business days.
              </p>
              <p class="text-sm text-gray-500 dark:text-gray-400">
                Perfect for last-minute gifts or urgent needs.
              </p>
            </div>
            <div class="border-l-4 border-secondary dark:border-accent/50 pl-4">
              <h3 class="font-semibold text-primary dark:text-gray-100 mb-2">
                Overnight Shipping
              </h3>
              <p class="text-gray-600 dark:text-gray-300 mb-2">
                $29.99 - Next business day delivery (order before 2 PM EST).
              </p>
              <p class="text-sm text-gray-500 dark:text-gray-400">
                Available for most locations. Contact us for availability.
              </p>
            </div>
          </div>
        </section>

        <!-- Processing Time -->
        <section class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <h2 class="text-2xl font-semibold text-primary dark:text-gray-100 mb-4 flex items-center gap-2">
            <ClockIcon class="w-6 h-6 text-accent" />
            Processing Time
          </h2>
          <p class="text-gray-600 dark:text-gray-300 mb-4">
            Orders are typically processed within 1-2 business days. During peak seasons or sales, processing may take up to 3 business days.
          </p>
          <ul class="space-y-2 text-gray-600 dark:text-gray-300">
            <li class="flex items-start gap-2">
              <CheckCircleIcon class="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <span>Orders placed before 2 PM EST are processed the same day</span>
            </li>
            <li class="flex items-start gap-2">
              <CheckCircleIcon class="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <span>Weekend orders are processed on the next business day</span>
            </li>
            <li class="flex items-start gap-2">
              <CheckCircleIcon class="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <span>You'll receive an email confirmation once your order ships</span>
            </li>
          </ul>
        </section>

        <!-- Tracking -->
        <section class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <h2 class="text-2xl font-semibold text-primary dark:text-gray-100 mb-4 flex items-center gap-2">
            <MapPinIcon class="w-6 h-6 text-accent" />
            Order Tracking
          </h2>
          <p class="text-gray-600 dark:text-gray-300 mb-4">
            Once your order ships, you'll receive a tracking number via email. You can track your package:
          </p>
          <ul class="space-y-2 text-gray-600 dark:text-gray-300">
            <li class="flex items-start gap-2">
              <CheckCircleIcon class="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <span>Through your account dashboard</span>
            </li>
            <li class="flex items-start gap-2">
              <CheckCircleIcon class="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <span>Using the tracking link in your shipping confirmation email</span>
            </li>
            <li class="flex items-start gap-2">
              <CheckCircleIcon class="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <span>On the carrier's website using your tracking number</span>
            </li>
          </ul>
        </section>

        <!-- International Shipping -->
        <section class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <h2 class="text-2xl font-semibold text-primary dark:text-gray-100 mb-4 flex items-center gap-2">
            <GlobeAltIcon class="w-6 h-6 text-accent" />
            International Shipping
          </h2>
          <p class="text-gray-600 dark:text-gray-300 mb-4">
            We currently ship to the following countries:
          </p>
          <div class="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
            <div
              v-for="country in countries"
              :key="country"
              class="text-gray-600 dark:text-gray-300 flex items-center gap-2"
            >
              <CheckCircleIcon class="w-4 h-4 text-accent" />
              <span>{{ country }}</span>
            </div>
          </div>
          <p class="text-sm text-gray-500 dark:text-gray-400">
            International shipping costs and delivery times vary by destination. Duties and taxes may apply and are the responsibility of the customer.
          </p>
        </section>

        <!-- Carbon Neutral Shipping -->
        <section class="bg-accent/10 dark:bg-accent/20 rounded-lg p-6">
          <h2 class="text-2xl font-semibold text-primary dark:text-gray-100 mb-4 flex items-center gap-2">
            <SparklesIcon class="w-6 h-6 text-accent" />
            Carbon-Neutral Shipping
          </h2>
          <p class="text-gray-600 dark:text-gray-300">
            All our shipping is 100% carbon-neutral. We offset the carbon footprint of every shipment through verified carbon offset programs, at no additional cost to you. This is part of our commitment to sustainability.
          </p>
        </section>
      </div>

      <!-- Contact -->
      <div class="text-center p-8 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <h2 class="text-2xl font-semibold text-primary dark:text-gray-100 mb-4">
          Questions about shipping?
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Our support team is here to help with any shipping inquiries.
        </p>
        <RouterLink
          to="/contact"
          class="inline-block bg-primary dark:bg-gray-700 text-light dark:text-gray-100 px-6 py-3 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-600 transition-colors"
        >
          Contact Us
        </RouterLink>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import {
  TruckIcon,
  ClockIcon,
  MapPinIcon,
  GlobeAltIcon,
  SparklesIcon,
  CheckCircleIcon,
} from "@heroicons/vue/24/outline";
import Header from "@/components/ui/Header.vue";
import Footer from "@/components/ui/Footer.vue";

const countries = [
  "United States",
  "Canada",
  "United Kingdom",
  "Australia",
  "Germany",
  "France",
  "Netherlands",
  "Sweden",
  "Norway",
  "Denmark",
  "New Zealand",
  "Japan",
];
</script>

