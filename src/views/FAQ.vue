<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 pt-20">
    <Header />
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Page Header -->
      <div class="text-center mb-12">
        <h1
          class="text-4xl sm:text-5xl font-bold text-primary dark:text-gray-100 mb-4"
        >
          Frequently Asked Questions
        </h1>
        <p class="text-lg text-gray-600 dark:text-gray-400">
          Find answers to common questions about Eco Swift
        </p>
      </div>

      <!-- FAQ Items -->
      <div class="space-y-4">
        <div
          v-for="(faq, index) in faqs"
          :key="index"
          class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
        >
          <button
            @click="toggleFaq(index)"
            class="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <h3
              class="text-lg font-semibold text-primary dark:text-gray-100 pr-4"
            >
              {{ faq.question }}
            </h3>
            <ChevronDownIcon
              :class="[
                'w-5 h-5 text-gray-500 dark:text-gray-400 flex-shrink-0 transition-transform duration-300 ease-in-out',
                openFaqs[index] ? 'rotate-180' : '',
              ]"
            />
          </button>
          <Transition name="faq-accordion" mode="out-in">
            <div v-if="openFaqs[index]" key="open" class="faq-content">
              <p class="text-gray-600 dark:text-gray-300 leading-relaxed">
                {{ faq.answer }}
              </p>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Contact Support -->
      <div
        class="mt-12 text-center p-8 bg-accent/10 dark:bg-accent/20 rounded-lg"
      >
        <h2 class="text-2xl font-semibold text-primary dark:text-gray-100 mb-4">
          Still have questions?
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Can't find the answer you're looking for? Please contact our support
          team.
        </p>
        <RouterLink
          to="/contact"
          class="inline-block bg-primary dark:bg-gray-800 text-light dark:text-gray-100 px-6 py-3 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors"
        >
          Contact Us
        </RouterLink>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { ChevronDownIcon } from "@heroicons/vue/24/outline";
import Header from "@/components/ui/Header.vue";
import Footer from "@/components/ui/Footer.vue";

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "What makes Eco Swift products sustainable?",
    answer:
      "All our products are carefully selected based on their environmental impact. We prioritize items made from recycled materials, organic sources, and sustainable manufacturing processes. Each product is certified by recognized environmental standards.",
  },
  {
    question: "How do I track my order?",
    answer:
      "Once your order ships, you'll receive a tracking number via email. You can use this number on our website or the carrier's website to track your package in real-time. You can also view order status in your account dashboard.",
  },
  {
    question: "What is your shipping policy?",
    answer:
      "We offer free shipping on orders over $50. Standard shipping takes 5-7 business days, while express shipping (2-3 business days) is available for an additional fee. All our shipping is carbon-neutral.",
  },
  {
    question: "Can I return or exchange items?",
    answer:
      "Yes! We offer a 30-day return policy for unused items in their original packaging. Items must be in resellable condition. Please visit our Returns page for detailed instructions on how to initiate a return.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Currently, we ship to select countries. Please check our Shipping Info page for the complete list of countries we serve. International shipping times and costs vary by destination.",
  },
  {
    question: "How do I cancel my order?",
    answer:
      "You can cancel your order within 24 hours of placing it by contacting our support team or through your account dashboard. After 24 hours, orders cannot be cancelled but can be returned once received.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and Apple Pay. All transactions are secure and encrypted for your protection.",
  },
  {
    question: "How can I become a vendor?",
    answer:
      "We're always looking for sustainable product partners! Please visit our vendor registration page or contact us directly with information about your products and sustainability certifications.",
  },
  {
    question: "Are your products certified organic?",
    answer:
      "Many of our products are certified organic, and this is clearly indicated on each product page. We work with certified suppliers and maintain strict standards for all organic products in our catalog.",
  },
  {
    question: "How do I update my account information?",
    answer:
      "You can update your account information at any time by logging into your account and navigating to the Profile Settings section. Changes to email or password may require verification.",
  },
];

const openFaqs = ref<boolean[]>(new Array(faqs.length).fill(false));

const toggleFaq = (index: number) => {
  openFaqs.value[index] = !openFaqs.value[index];
};
</script>

<style scoped>
/* Smooth accordion transition */
.faq-accordion-enter-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.faq-accordion-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.faq-accordion-enter-from {
  opacity: 0;
  max-height: 0;
  padding-top: 0;
  padding-bottom: 0;
  transform: translateY(-10px);
}

.faq-accordion-enter-to {
  opacity: 1;
  max-height: 500px;
  transform: translateY(0);
}

.faq-accordion-leave-from {
  opacity: 1;
  max-height: 500px;
  transform: translateY(0);
}

.faq-accordion-leave-to {
  opacity: 0;
  max-height: 0;
  padding-top: 0;
  padding-bottom: 0;
  transform: translateY(-10px);
}

.faq-content {
  padding: 0 1.5rem 1rem 1.5rem;
  overflow: hidden;
}
</style>
