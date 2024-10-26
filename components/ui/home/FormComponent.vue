<template>
  <section class="my-16 containerClass grid grid-cols-2 gap-4 md:gap-12">
    <div class="space-y-4">
      <p class="font-bold text-gray-950 md:text-3xl text-2xl">للتواصل معنا:</p>
      <p class="font-medium text-base md:text-lg text-gray-600">
        نحن نفهم أن كل عميل لديه احتياجات فريدة، لذلك نقدم لك خدمة عملاء مخصصة.
        لا تتردد في التواصل معنا، وسنعمل معك بشكل فردي لتلبية احتياجاتك بالكامل.
      </p>
      <div class="text-gray-600 flex-wrap flex items-center gap-2">
        <Icon
          name="mdi:map-marker-outline"
          class="text-gray-600"
          size="1.5rem"
        />
        <p class="text-lg block md:inline-block">العنوان:</p>
        <p class="inline-block">اسم المدينه-المنطيقه-اسم الشارع-رقم المبنى</p>
      </div>
      <div class="text-gray-600 flex-wrap flex items-center gap-2">
        <Icon name="mdi:timer-outline" class="text-gray-600" size="1.5rem" />
        <p class="text-lg block md:inline-block">مواعيد العمل:</p>
        <p class="inline-block">السبت الى الخميس من 8 صباحا الى 5 مساء</p>
      </div>
      <div class="text-gray-600 flex-wrap flex items-center gap-2">
        <Icon name="mdi:email-outline" class="text-gray-600" size="1.5rem" />
        <p class="text-lg block md:inline-block">البريد الالكتروني:</p>
        <p class="inline-block">username1@gmail.com</p>
      </div>
      <div class="text-gray-600 flex-wrap flex items-center gap-2">
        <Icon name="solar:phone-outline" class="text-gray-600" size="1.5rem" />
        <p class="text-lg block md:inline-block">التيليفون:</p>
        <p class="inline-block">01223456789</p>
      </div>
      <hr class="w-[185px] bg-gray-600 h-[1px]" />
      <div
        class="flex gap-2 cursor-pointer"
      >
        <Icon
          name="mdi:whatsapp"
          class="hover:text-textBlue active:text-textBlue transition-all duration-300 text-gray-950"
          size="2rem"
        />
        <hr class="w-[2px] h-8 bg-gray-600"/>
        <Icon
          name="mdi:telegram"
          class="hover:text-textBlue active:text-textBlue transition-all duration-300 text-gray-950"
          size="2rem"
        />
         <hr class="w-[2px] h-8 bg-gray-600"/>
        <Icon
          name="teenyicons:facebook-outline"
          class="text-gray-950 hover:text-textBlue active:text-textBlue transition-all duration-300"
          size="2rem"
        />
         <hr class="w-[2px] h-8 bg-gray-600"/>
        <Icon
          name="mdi:instagram"
          class="hover:text-textBlue active:text-textBlue transition-all duration-300 text-gray-950"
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
      <p class="text-center text-gray-950 font-bold text-2xl">اكتب رسالتك</p>
      <VeeField
        v-model="FormData.name"
        class="w-full outline-none bg-gray-50 border border-gray-200 text-gray-500 placeholder:text-gray-500 font-semibold py-4 px-8 text-sm"
        placeholder="اسمك"
        rules="required|min:3|max-30|alphaSpaces"
        type="text"
        name="name"
        id="name"
      />
      <VeeErrorMessage name="name" class="text-red-500 font-semibold text-sm" />
      <VeeField
        v-model="FormData.email"
        class="w-full outline-none bg-gray-50 border border-gray-200 text-gray-500 placeholder:text-gray-500 font-semibold py-4 px-8 text-sm"
        placeholder="الايميل"
        rules="required|min:3|max-30|email"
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
        placeholder="رقم التليفون"
        rules="required|min:3|max-30|numeric"
        type="tel"
        name="tel"
        id="tel"
      />
      <VeeErrorMessage name="tel" class="text-red-500 font-semibold text-sm" />
      <VeeField
        v-model="FormData.message"
        as="textarea"
        class="w-full h-[122px] outline-none border bg-gray-50 resize-none border-gray-200 text-gray-500 placeholder:text-gray-500 font-semibold py-6 px-8 text-sm"
        placeholder="اكتب رسالتك/سؤالك هنا"
        rules="required|min:6|max-30|alphaSpaces"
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
        class="w-full text-white hover:bg-textBlue transition-all duration-300 active:bg-textBlue bg-gray-950 rounded-lg py-[10px] text-center px-6"
        :class="{ isSubmitting: 'bg-gray-300' }"
      >
        ارسال
      </button>
    </VeeForm>
  </section>
</template>
<script setup>
const FormData = reactive({ name: "", email: "", phone: "", message: "" });
// import { useI18n } from "vue-i18n";

const { locale } = useI18n();
// const { t, locale } = useI18n();

// useSeoMeta({
//   title: t("seoMega.home.title"),
//   description: t("seoMega.home.description"),
//   ogTitle: t("seoMega.home.title"),
//   ogDescription: t("seoMega.home.description"),
//   ogUrl: `https://www.megatron-soft.com/${locale.value}`,
//   twitterTitle: t("seoMega.home.title"),
//   twitterDescription: t("seoMega.home.description"),
//   twitterImage: "https://www.megatron-soft.com/logo.svg",
//   twitterCard: "summary",
//   ogImage: "https://www.megatron-soft.com/logo.svg",
//   ogSiteName: `https://www.megatron-soft.com/${locale.value}`,
//   ogImageAlt: t("seoMega.home.title"),
//   ogImageHeight: "350",
//   ogImageWidth: "350",
//   ogImageType: "image/svg+xml",
// });
const submit = (_, { resetForm }) => {
  console.log(FormData.name);
  console.log(FormData.email);
  console.log(FormData.phone);
  console.log(FormData.message);

  resetForm();
};
</script>
