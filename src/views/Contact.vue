<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 pt-20">
    <Header />
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Page Header -->
      <div class="text-center mb-12">
        <h1 class="text-4xl sm:text-5xl font-bold text-primary dark:text-gray-100 mb-4">
          Contact Us
        </h1>
        <p class="text-lg text-gray-600 dark:text-gray-400">
          We'd love to hear from you. Get in touch with our team.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Contact Form -->
        <div class="lg:col-span-2">
          <div class="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 class="text-2xl font-semibold text-primary dark:text-gray-100 mb-6">
              Send us a Message
            </h2>
            <form @submit.prevent="handleSubmit" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    for="name"
                    class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Name *
                  </label>
                  <input
                    id="name"
                    v-model="form.name"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-primary dark:text-gray-100 focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    for="email"
                    class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="email"
                    v-model="form.email"
                    type="email"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-primary dark:text-gray-100 focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label
                  for="subject"
                  class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Subject *
                </label>
                <select
                  id="subject"
                  v-model="form.subject"
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-primary dark:text-gray-100 focus:ring-2 focus:ring-accent focus:border-transparent"
                >
                  <option value="">Select a subject</option>
                  <option value="order">Order Inquiry</option>
                  <option value="shipping">Shipping Question</option>
                  <option value="return">Return/Exchange</option>
                  <option value="product">Product Question</option>
                  <option value="account">Account Issue</option>
                  <option value="vendor">Vendor Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label
                  for="message"
                  class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  v-model="form.message"
                  required
                  rows="6"
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-primary dark:text-gray-100 focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                  placeholder="Tell us how we can help..."
                ></textarea>
              </div>
              <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full bg-primary dark:bg-gray-700 text-light dark:text-gray-100 px-6 py-3 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span v-if="isSubmitting">Sending...</span>
                <span v-else>Send Message</span>
              </button>
              <p v-if="submitSuccess" class="text-green-600 dark:text-green-400 text-center">
                Thank you! Your message has been sent. We'll get back to you soon.
              </p>
              <p v-if="submitError" class="text-red-600 dark:text-red-400 text-center">
                {{ submitError }}
              </p>
            </form>
          </div>
        </div>

        <!-- Contact Information -->
        <div class="space-y-6">
          <div class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <h3 class="text-xl font-semibold text-primary dark:text-gray-100 mb-4">
              Contact Information
            </h3>
            <div class="space-y-4">
              <div class="flex items-start gap-3">
                <EnvelopeIcon class="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p class="font-medium text-primary dark:text-gray-100">Email</p>
                  <a
                    href="mailto:support@ecoswift.com"
                    class="text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
                  >
                    support@ecoswift.com
                  </a>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <PhoneIcon class="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p class="font-medium text-primary dark:text-gray-100">Phone</p>
                  <a
                    href="tel:+1234567890"
                    class="text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
                  >
                    +1 (234) 567-890
                  </a>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <ClockIcon class="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p class="font-medium text-primary dark:text-gray-100">Hours</p>
                  <p class="text-gray-600 dark:text-gray-400">
                    Monday - Friday: 9 AM - 6 PM EST<br />
                    Saturday: 10 AM - 4 PM EST<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <MapPinIcon class="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p class="font-medium text-primary dark:text-gray-100">Address</p>
                  <p class="text-gray-600 dark:text-gray-400">
                    123 Eco Street<br />
                    Green City, GC 12345<br />
                    United States
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-accent/10 dark:bg-accent/20 rounded-lg p-6">
            <h3 class="text-xl font-semibold text-primary dark:text-gray-100 mb-3">
              Quick Links
            </h3>
            <ul class="space-y-2">
              <li>
                <RouterLink
                  to="/faq"
                  class="text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
                >
                  FAQ
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  to="/shipping"
                  class="text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
                >
                  Shipping Info
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  to="/returns"
                  class="text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
                >
                  Returns
                </RouterLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import {
  EnvelopeIcon,
  PhoneIcon,
  ClockIcon,
  MapPinIcon,
} from "@heroicons/vue/24/outline";
import { useToastStore } from "@/stores/toast";
import Header from "@/components/ui/Header.vue";
import Footer from "@/components/ui/Footer.vue";

const toastStore = useToastStore();

const form = ref({
  name: "",
  email: "",
  subject: "",
  message: "",
});

const isSubmitting = ref(false);
const submitSuccess = ref(false);
const submitError = ref("");

const handleSubmit = async () => {
  isSubmitting.value = true;
  submitError.value = "";
  submitSuccess.value = false;

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // In a real app, you would send this to your backend
    console.log("Contact form submitted:", form.value);

    submitSuccess.value = true;
    toastStore.success("Message sent successfully! We'll get back to you soon.");
    form.value = {
      name: "",
      email: "",
      subject: "",
      message: "",
    };

    setTimeout(() => {
      submitSuccess.value = false;
    }, 5000);
  } catch (error) {
    submitError.value = "Failed to send message. Please try again.";
    toastStore.error("Failed to send message. Please try again.");
  } finally {
    isSubmitting.value = false;
  }
};
</script>

