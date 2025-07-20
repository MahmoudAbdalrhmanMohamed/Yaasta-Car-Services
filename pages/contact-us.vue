<template>
  <section
    class="bg-gray-100 py-16 overflow-x-hidden containerClass grid md:grid-cols-2 gap-4 md:gap-12"
  >
    <Teleport to="#teleports">
      <div class="w-full h-full absolute top-0 left-0 bg-gray-100 -z-10"></div>
    </Teleport>
    <div class="space-y-4">
      <p class="font-bold text-gray-950 md:text-3xl text-2xl">
        {{ $t("contactus.head") }}
      </p>
      <p class="font-medium text-base md:text-lg text-gray-600">
        {{ $t("contactus.para") }}
      </p>
      <div class="text-gray-600 flex-wrap flex items-center gap-2">
        <Icon
          name="mdi:map-marker-outline"
          class="text-gray-600"
          size="1.5rem"
        />
        <p class="text-lg block md:inline-block">
          {{ $t("contactus.address.head") }}
        </p>
        <p class="inline-block text-black font-semibold">
          {{ $t("contactus.address.para") }}
        </p>
      </div>
      <div class="text-gray-600 flex-wrap flex items-center gap-2">
        <Icon name="mdi:timer-outline" class="text-gray-600" size="1.5rem" />
        <p class="text-lg block md:inline-block">
          {{ $t("contactus.work.head") }}
        </p>
        <p class="inline-block text-black font-semibold">
          {{ $t("contactus.work.para") }}
        </p>
      </div>
      <div class="text-gray-600 flex-wrap flex items-center gap-2">
        <Icon name="mdi:email-outline" class="text-gray-600" size="1.5rem" />
        <p class="text-lg block md:inline-block">
          {{ $t("contactus.mail.head") }}
        </p>
        <p class="inline-block text-black font-semibold">username1@gmail.com</p>
      </div>
      <div class="text-gray-600 flex-wrap flex items-center gap-2">
        <Icon name="solar:phone-outline" class="text-gray-600" size="1.5rem" />
        <p class="text-lg block md:inline-block">
          {{ $t("contactus.phone.head") }}
        </p>
        <p class="inline-block text-black font-semibold">01223456789</p>
      </div>
      <hr class="w-[185px] bg-gray-600 h-[1px]" />
      <div class="flex gap-2 cursor-pointer">
        <Icon
          name="mdi:whatsapp"
          class="hover:text-greenColor active:text-greenColor transition-all duration-300 text-gray-950"
          size="2rem"
        />
        <hr class="w-[2px] h-8 bg-gray-600" />
        <Icon
          name="mdi:telegram"
          class="hover:text-greenColor active:text-greenColor transition-all duration-300 text-gray-950"
          size="2rem"
        />
        <hr class="w-[2px] h-8 bg-gray-600" />
        <Icon
          name="teenyicons:facebook-outline"
          class="hover:text-greenColor active:text-greenColor transition-all duration-300 text-gray-950"
          size="2rem"
        />
        <hr class="w-[2px] h-8 bg-gray-600" />
        <Icon
          name="mdi:instagram"
          class="hover:text-greenColor active:text-greenColor transition-all duration-300 text-gray-950"
          size="2rem"
        />
      </div>
    </div>
    <VeeForm
      v-auto-animate
      v-slot="{ isSubmitting }"
      @submit="submit"
      class="border border-db p-11 rounded-2xl space-y-4"
    >
      <p class="text-center text-gray-950 font-bold text-2xl">
        {{ $t("contactus.form.head") }}
      </p>
      <VeeField
        v-model="FormData.name"
        class="w-full outline-none bg-gray-50 border border-gray-200 text-gray-500 placeholder:text-gray-500 font-semibold py-4 px-8 text-sm"
        :placeholder="$t('contactus.form.name')"
        rules="required|min:3|max:50|alphaSpaces"
        type="text"
        name="name"
        id="name"
      />
      <VeeErrorMessage name="name" class="text-red-500 font-semibold text-sm" />
      <VeeField
        v-model="FormData.email"
        class="w-full outline-none bg-gray-50 border border-gray-200 text-gray-500 placeholder:text-gray-500 font-semibold py-4 px-8 text-sm"
        :placeholder="$t('contactus.form.mail')"
        rules="required|min:10|max:100|email"
        type="email"
        name="email"
        id="email"
      />
      <VeeErrorMessage
        name="email"
        class="text-red-500 font-semibold text-sm"
      />
      <VeeField
        v-model="FormData.phone"
        :class="locale === 'ar' ? 'text-right' : ''"
        class="w-full outline-none bg-gray-50 border border-gray-200 text-gray-500 placeholder:text-gray-500 font-semibold py-4 px-8 text-sm"
        :placeholder="$t('contactus.form.phone')"
        rules="required|min:6|max:30|numeric"
        type="tel"
        name="tel"
        id="tel"
      />
      <VeeErrorMessage name="tel" class="text-red-500 font-semibold text-sm" />
      <VeeField
        v-model="FormData.message"
        as="textarea"
        class="w-full h-[122px] outline-none border bg-gray-50 resize-none border-gray-200 text-gray-500 placeholder:text-gray-500 font-semibold py-6 px-8 text-sm"
        :placeholder="$t('contactus.form.message')"
        rules="min:6"
        type="text"
        name="message"
        id="message"
      />
      <VeeErrorMessage
        name="message"
        class="text-red-500 font-semibold text-sm"
      />
      <button
        type="submit"
        :disabled="isSubmitting"
        class="w-full text-white hover:bg-greenColor transition-all duration-300 active:bg-greenColor bg-gray-950 rounded-lg py-[10px] text-center px-6"
        :class="{ isSubmitting: 'bg-gray-300' }"
      >
        {{ $t("contactus.form.submit") }}
      </button>
    </VeeForm>

    <transition name="left">
      <div v-if="showSuccess" class="fixed bottom-4 right-4 z-50">
        <div
          class="bg-green-100 border-s-4 border-green-500 text-green-700 p-4 rounded-lg shadow-lg"
          role="alert"
        >
          <div class="flex items-center">
            <Icon
              name="mdi:check-circle-outline"
              class="text-green-500 me-2"
              size="1.5rem"
            />
            <div>
              <p class="font-bold">{{ $t("notification.success") }}</p>
              <p>{{ $t("notification.message_sent") }}</p>
            </div>
            <button
              @click="showSuccess = false"
              class="ml-4 text-green-700 hover:text-green-900"
            >
              <Icon name="mdi:close" size="1.2rem" />
            </button>
          </div>
        </div>
      </div>
    </transition>
    <transition name="left">
      <!-- Error Notification -->
      <div v-if="showError" class="fixed bottom-4 right-4 z-50">
        <div
          class="bg-red-100 border-s-4 border-red-500 text-red-700 p-4 rounded-lg shadow-lg"
          role="alert"
        >
          <div class="flex items-center">
            <Icon
              name="mdi:alert-circle-outline"
              class="text-red-500 me-2"
              size="1.5rem"
            />
            <div>
              <p class="font-bold">{{ $t("notification.error") }}</p>
              <p>{{ errorMessage }}</p>
            </div>
            <button
              @click="showError = false"
              class="ml-4 text-red-700 hover:text-red-900"
            >
              <Icon name="mdi:close" size="1.2rem" />
            </button>
          </div>
        </div>
      </div>
    </transition>
  </section>
</template>

<script setup>
const date = new Date();
const FormData = reactive({
  id: date.toISOString(),
  name: "",
  email: "",
  phone: "",
  message: "",
});
const showSuccess = ref(false);
const showError = ref(false);
const errorMessage = ref("");
const { locale, t } = useI18n();

const submit = async (_, { resetForm }) => {
  try {
    const response = await submitFormToAPI(FormData);

    if (response) {
      // Show success message from backend or default
      showSuccess.value = true;
      errorMessage.value =
        response.message ||
        (locale.value === "ar"
          ? "تم إرسال رسالتك بنجاح"
          : "Your message has been sent successfully");
      setTimeout(() => (showSuccess.value = false), 5000);
      resetForm();
    } else {
      // Show error message from backend
      throw new Error(
        response.message ||
          (locale.value === "ar"
            ? "فشل إرسال النموذج"
            : "Form submission failed")
      );
    }
  } catch (error) {
    // Handle different types of errors
    let message = error.message;

    // If error comes from $fetch with response
    if (error.response) {
      const data = error.data || error.response._data;
      message =
        data?.message ||
        (locale.value === "ar" ? "حدث خطأ في الخادم" : "Server error occurred");

      // Handle validation errors
      if (error.response.status === 422 && data.errors) {
        message = Object.values(data.errors).join("\n");
      }
    }

    // Network errors
    else if (error.name === "FetchError") {
      message =
        locale.value === "ar"
          ? "تعذر الاتصال بالخادم"
          : "Could not connect to server";
    }

    errorMessage.value = message;
    showError.value = true;
    setTimeout(() => (showError.value = false), 5000);
  }
};

const submitFormToAPI = async (data) => {
  return await $fetch("https://sheetdb.io/api/v1/3xeeakfblwskb", {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
    },
  });
};

useSeoMeta({
  title:
    locale.value === "ar" ? "اتصل بنا - شركتنا" : "Contact Us - Our Company",
  ogTitle:
    locale.value === "ar" ? "اتصل بنا - شركتنا" : "Contact Us - Our Company",
  description:
    locale.value === "ar"
      ? "تواصل معنا للحصول على دعم سريع واحترافي. نحن هنا لمساعدتك في أي استفسارات."
      : "Get in touch with us for quick and professional support. We are here to help you.",
  ogDescription:
    locale.value === "ar"
      ? "تواصل معنا للحصول على دعم سريع واحترافي. نحن هنا لمساعدتك في أي استفسارات."
      : "Get in touch with us for quick and professional support. We are here to help you.",
  ogType: "website",
  ogUrl: "https://yourwebsite.com/contact", // change to real URL
  ogImage: "https://yourwebsite.com/images/contact-us.jpg", // optional image
  twitterCard: "summary_large_image",
});
</script>

<style scoped>
.left-enter-from,
.left-leave-to {
  transform: translateX(300px);
  opacity: 0;
}

.left-enter-to,
.left-leave-from {
  transform: translateX(0);
  opacity: 100;
}
.left-enter-active,
.left-leave-active {
  transition: 0.5s;
}
</style>
