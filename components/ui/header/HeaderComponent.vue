<template>
  <header class="containerClass pt-6 sticky top-1 z-40">
    <nav
      ref="navBar"
      class="py-4 px-11 grid grid-cols-12 items-center z-10 rounded-[20px] backdrop-blur-[35px] bg-gray-950"
    >
      <nuxt-link :to="localePath('/')" class="semi:col-span-1 col-span-2">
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

const localePath = useLocalePath();

useHead({
  bodyAttrs: {
    style: {
      direction: direction,
    },
  },
  htmlAttrs: {
    lang: locale,
    dir: direction,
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
