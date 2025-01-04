<template>
  <header class="containerClass pt-6 sticky top-1 z-40">
    <nav
      ref="navBar"
      class="py-4 px-11 grid grid-cols-12 items-center z-10 rounded-[20px] backdrop-blur-[35px] bg-gray-950"
    >
      <nuxt-link to="/" class="semi:col-span-1 col-span-2">
        <img
          loading="eager"
          class="w-[55px] rounded-lg h-[40px] transition-all duration-300 hover:scale-110 hover:rotate-12"
          src="/logoWhite.webp"
          alt="img"
        />
      </nuxt-link>
      <UiHeaderLargeComponent class="lg:grid hidden lg:col-span-11" />
      <UiHeaderSmallComponent
        class="lg:hidden col-span-6 col-start-7 justify-self-end"
      />
    </nav>
  </header>
</template>

<script setup>
import { useI18n } from "vue-i18n";

const { locale } = useI18n();

const direction = computed(() => (locale.value === "ar" ? "rtl" : "ltr"));

useHead({
  bodyAttrs: {
    style: {
      direction: direction,
    },
  },
  htmlAttrs: {
    lang: locale,
  },
  link: [
    {
      rel: "preload",
      as: "image",
      href: "/logo.svg",
      fetchpriority: "high",
      type: "image/svg+xml",
    },
  ],
});
</script>
<!-- /* https://lottiefiles.com/animations/car-inspection-567-rgZKj4BXYu */

position: absolute;
width: 234.38px;
height: 234.38px;
left: calc(50% - 234.38px/2 + 5.47px);
top: 0px;

background: url(.png);
 -->
