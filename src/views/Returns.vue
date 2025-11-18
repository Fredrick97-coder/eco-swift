<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 pt-20">
    <Header />
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Page Header -->
      <div class="text-center mb-12">
        <h1 class="text-4xl sm:text-5xl font-bold text-primary dark:text-gray-100 mb-4">
          Returns & Exchanges
        </h1>
        <p class="text-lg text-gray-600 dark:text-gray-400">
          We want you to be completely satisfied with your purchase
        </p>
      </div>

      <!-- Return Policy -->
      <div class="space-y-8 mb-12">
        <section class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <h2 class="text-2xl font-semibold text-primary dark:text-gray-100 mb-4 flex items-center gap-2">
            <ArrowPathIcon class="w-6 h-6 text-accent" />
            Return Policy
          </h2>
          <div class="space-y-4">
            <div>
              <h3 class="font-semibold text-primary dark:text-gray-100 mb-2">
                30-Day Return Window
              </h3>
              <p class="text-gray-600 dark:text-gray-300">
                You have 30 days from the date of delivery to return or exchange items. Items must be unused, in their original packaging, and in resellable condition.
              </p>
            </div>
            <div>
              <h3 class="font-semibold text-primary dark:text-gray-100 mb-2">
                Eligible Items
              </h3>
              <p class="text-gray-600 dark:text-gray-300 mb-2">
                Most items can be returned, except:
              </p>
              <ul class="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-300 ml-4">
                <li>Personalized or custom-made items</li>
                <li>Items that have been used or damaged</li>
                <li>Items without original packaging or tags</li>
                <li>Final sale items (clearly marked)</li>
              </ul>
            </div>
          </div>
        </section>

        <!-- How to Return -->
        <section class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <h2 class="text-2xl font-semibold text-primary dark:text-gray-100 mb-4 flex items-center gap-2">
            <DocumentTextIcon class="w-6 h-6 text-accent" />
            How to Return
          </h2>
          <div class="space-y-4">
            <div class="flex gap-4">
              <div class="flex-shrink-0 w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                <span class="text-accent font-bold">1</span>
              </div>
              <div>
                <h3 class="font-semibold text-primary dark:text-gray-100 mb-1">
                  Initiate Return
                </h3>
                <p class="text-gray-600 dark:text-gray-300">
                  Log into your account and go to "Order History". Select the order and click "Return Items". Alternatively, contact our support team with your order number.
                </p>
              </div>
            </div>
            <div class="flex gap-4">
              <div class="flex-shrink-0 w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                <span class="text-accent font-bold">2</span>
              </div>
              <div>
                <h3 class="font-semibold text-primary dark:text-gray-100 mb-1">
                  Package Items
                </h3>
                <p class="text-gray-600 dark:text-gray-300">
                  Place items in their original packaging with all tags attached. Include the return form (provided via email) inside the package.
                </p>
              </div>
            </div>
            <div class="flex gap-4">
              <div class="flex-shrink-0 w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                <span class="text-accent font-bold">3</span>
              </div>
              <div>
                <h3 class="font-semibold text-primary dark:text-gray-100 mb-1">
                  Ship Back
                </h3>
                <p class="text-gray-600 dark:text-gray-300">
                  Use the prepaid return label provided in your return confirmation email. Drop off at any authorized carrier location or schedule a pickup.
                </p>
              </div>
            </div>
            <div class="flex gap-4">
              <div class="flex-shrink-0 w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                <span class="text-accent font-bold">4</span>
              </div>
              <div>
                <h3 class="font-semibold text-primary dark:text-gray-100 mb-1">
                  Receive Refund
                </h3>
                <p class="text-gray-600 dark:text-gray-300">
                  Once we receive and process your return (typically 3-5 business days), your refund will be issued to the original payment method within 5-10 business days.
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- Exchanges -->
        <section class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <h2 class="text-2xl font-semibold text-primary dark:text-gray-100 mb-4 flex items-center gap-2">
            <ArrowsRightLeftIcon class="w-6 h-6 text-accent" />
            Exchanges
          </h2>
          <p class="text-gray-600 dark:text-gray-300 mb-4">
            To exchange an item for a different size or color:
          </p>
          <ol class="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-300 ml-4">
            <li>Initiate a return for the original item</li>
            <li>Place a new order for the desired size/color</li>
            <li>Once we receive your return, we'll process the refund for the original item</li>
          </ol>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-4">
            Note: Exchanges are processed as a return and new purchase to ensure you get the correct item quickly.
          </p>
        </section>

        <!-- Refund Information -->
        <section class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <h2 class="text-2xl font-semibold text-primary dark:text-gray-100 mb-4 flex items-center gap-2">
            <CurrencyDollarIcon class="w-6 h-6 text-accent" />
            Refund Information
          </h2>
          <div class="space-y-3 text-gray-600 dark:text-gray-300">
            <p>
              <strong class="text-primary dark:text-gray-100">Refund Method:</strong> Refunds are issued to the original payment method used for the purchase.
            </p>
            <p>
              <strong class="text-primary dark:text-gray-100">Processing Time:</strong> 3-5 business days after we receive your return, plus 5-10 business days for your bank to process.
            </p>
            <p>
              <strong class="text-primary dark:text-gray-100">Shipping Costs:</strong> Original shipping fees are non-refundable unless the return is due to our error or a defective item.
            </p>
            <p>
              <strong class="text-primary dark:text-gray-100">Return Shipping:</strong> Free return shipping is provided for all returns. Simply use the prepaid label included in your return confirmation.
            </p>
          </div>
        </section>

        <!-- Damaged or Defective Items -->
        <section class="bg-red-50 dark:bg-red-900/20 rounded-lg p-6 border border-red-200 dark:border-red-800">
          <h2 class="text-2xl font-semibold text-primary dark:text-gray-100 mb-4 flex items-center gap-2">
            <ExclamationTriangleIcon class="w-6 h-6 text-red-600 dark:text-red-400" />
            Damaged or Defective Items
          </h2>
          <p class="text-gray-600 dark:text-gray-300 mb-4">
            If you receive a damaged or defective item, please contact us immediately. We'll arrange for a free return and expedited replacement or full refund, including original shipping costs.
          </p>
          <RouterLink
            to="/contact"
            class="inline-block bg-red-600 dark:bg-red-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 dark:hover:bg-red-600 transition-colors"
          >
            Report Issue
          </RouterLink>
        </section>
      </div>

      <!-- Contact -->
      <div class="text-center p-8 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <h2 class="text-2xl font-semibold text-primary dark:text-gray-100 mb-4">
          Need help with a return?
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Our support team is ready to assist you with any return or exchange questions.
        </p>
        <RouterLink
          to="/contact"
          class="inline-block bg-primary dark:bg-gray-700 text-light dark:text-gray-100 px-6 py-3 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-600 transition-colors"
        >
          Contact Support
        </RouterLink>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import {
  ArrowPathIcon,
  DocumentTextIcon,
  ArrowsRightLeftIcon,
  CurrencyDollarIcon,
  ExclamationTriangleIcon,
} from "@heroicons/vue/24/outline";
import Header from "@/components/ui/Header.vue";
import Footer from "@/components/ui/Footer.vue";
</script>

