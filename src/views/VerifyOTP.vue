<template>
  <AuthLayout subtitle="We've sent a verification code to your email. Please enter it below.">
    <div>
      <!-- Header -->
      <div class="mb-8">
        <h2 class="text-3xl font-light text-primary dark:text-gray-100 mb-2">
          Verify Email
        </h2>
        <p class="text-gray-600 dark:text-gray-400">
          Enter the 6-digit code sent to
          <span class="font-medium">{{ email || "your email" }}</span>
        </p>
      </div>

      <!-- OTP Form -->
      <form @submit.prevent="handleVerifyOTP" class="space-y-6">
        <!-- OTP Input -->
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4 text-center">
            Verification Code
          </label>
          <div class="flex justify-center gap-3">
            <input
              v-for="(_digit, index) in otp"
              :key="index"
              v-model="otp[index]"
              type="text"
              maxlength="1"
              required
              @input="handleOtpInput(index, $event)"
              @keydown="handleOtpKeydown(index, $event)"
              @paste="handleOtpPaste($event)"
              class="w-12 h-14 text-center text-2xl font-medium border-2 border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-primary dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
            />
          </div>
        </div>

        <!-- Resend Code -->
        <div class="text-center">
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Didn't receive the code?
            <button
              type="button"
              @click="handleResend"
              :disabled="resendCooldown > 0"
              class="text-accent hover:text-accent/80 font-medium disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              Resend
              <span v-if="resendCooldown > 0">({{ resendCooldown }}s)</span>
            </button>
          </p>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="!isOtpComplete"
          class="w-full bg-primary dark:bg-gray-800 text-light dark:text-gray-100 py-3 px-6 rounded-lg font-medium hover:bg-secondary dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Verify Code
        </button>

        <!-- Change Email -->
        <div class="text-center">
          <button
            type="button"
            @click="$router.back()"
            class="text-sm text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
          >
            ← Change email address
          </button>
        </div>
      </form>
    </div>
  </AuthLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import AuthLayout from "@/components/auth/AuthLayout.vue";

const route = useRoute();

const email = ref((route.query.email as string) || "");
const otp = ref(["", "", "", "", "", ""]);
const resendCooldown = ref(0);

const isOtpComplete = computed(() => {
  return otp.value.every((digit) => digit !== "");
});

const handleOtpInput = (index: number, event: Event) => {
  const target = event.target as HTMLInputElement;
  const value = target.value.replace(/[^0-9]/g, "");

  if (value) {
    otp.value[index] = value;
    // Move to next input
    if (index < 5) {
      const nextInput = target.parentElement?.children[index + 1] as HTMLInputElement;
      nextInput?.focus();
    }
  } else {
    otp.value[index] = "";
  }
};

const handleOtpKeydown = (index: number, event: KeyboardEvent) => {
  if (event.key === "Backspace" && !otp.value[index] && index > 0) {
    const prevInput = (event.target as HTMLElement).parentElement?.children[index - 1] as HTMLInputElement;
    prevInput?.focus();
  }
};

const handleOtpPaste = (event: ClipboardEvent) => {
  event.preventDefault();
  const pastedData = event.clipboardData?.getData("text").replace(/[^0-9]/g, "").slice(0, 6);
  if (pastedData) {
    pastedData.split("").forEach((char, index) => {
      if (index < 6) {
        otp.value[index] = char;
      }
    });
    // Focus last input
    const inputs = (event.target as HTMLElement).parentElement?.querySelectorAll("input");
    if (inputs && inputs.length > 0) {
      (inputs[Math.min(pastedData.length - 1, 5)] as HTMLInputElement)?.focus();
    }
  }
};

const handleVerifyOTP = () => {
  const code = otp.value.join("");
  // TODO: Implement OTP verification
  console.log("Verify OTP:", code);
  // router.push("/");
};

const handleResend = () => {
  // TODO: Implement resend OTP
  console.log("Resend OTP");
  resendCooldown.value = 60;
  const interval = setInterval(() => {
    resendCooldown.value--;
    if (resendCooldown.value <= 0) {
      clearInterval(interval);
    }
  }, 1000);
};

onMounted(() => {
  // Auto-focus first input
  const firstInput = document.querySelector('input[type="text"]') as HTMLInputElement;
  firstInput?.focus();
});
</script>

