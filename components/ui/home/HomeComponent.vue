<template>
  <section
    class="bg-backgroundHeader overflow-x-hidden py-4 containerClass gap-32 md:gap-0 grid place-items-center md:grid-cols-2"
  >
    <div
      class="containerClass relative z-10 text-center md:text-start space-y-4 md:space-y-8"
    >
      <h1 class="font-bold text-2xl md:text-4xl text-gray-50">
        {{ $t("home.header") }}
      </h1>
      <p class="font-medium text-db md:text-xl text-base">
        {{ $t("home.para") }}
      </p>
      <NuxtLink
        :to="localePath('/#download')"
        class="border relative z-30 block transition-all duration-300 hover:border-transparent hover:bg-greenColor hover:text-white cursor-pointer mx-auto md:mx-0 text-gray-950 text-base font-semibold border-db rounded-lg bg-gray-50 py-[10px] px-8 w-fit"
      >
        {{ $t("home.btn") }}
      </NuxtLink>
    </div>
    <img
      src="/images/home/photo.webp"
      loading="eager"
      alt="img"
      v-once
      :width="imgWidth"
      :height="imgHeight"
    />

    <div
      class="absolute -z-10 w-full h-full -top-52 left-0 bg-backgroundHeader"
    ></div>

    <video
      src="/images/home/arrow.webm"
      autoplay
      playsinline
      muted
      loop
      @click="go"
      :class="$t('dir')"
      class="w-32 h-fit z-10 bottom-1/2 translate-y-[200%] sm:translate-y-[150%] md:translate-y-0 -translate-x-1/2 md:top-auto left-1/2 absolute rotate-90 md:bottom-0 cursor-pointer"
    >
      no support
    </video>
  </section>
</template>

<script setup>
const device = useNuxtApp().$device;

const localePath = useLocalePath();
const imgWidth = computed(() => {
  if (device.isMobile) return "200"; // Example mobile width
  if (device.isTablet) return "400"; // Example tablet width
  return "600"; // Desktop
});

const imgHeight = computed(() => {
  if (device.isMobile) return "150";
  if (device.isTablet) return "300";
  return "400";
});
const go = () => {
  window.scrollTo({
    top: 9999,
    left: 100,
    behavior: "smooth",
  });
};
useHead({
  link: [
    {
      rel: "preload",
      href: "/images/home/photo.webp",
      as: "image",
      fetchpriority: "high",
      type: "image/webp",
      tagPriority: "critical",
    },
    {
      rel: "prefetch",
      href: "/images/home/arrow.webm",
      type: "video/webm",
      tagPriority: "critical",
    },
  ],
});
</script>
