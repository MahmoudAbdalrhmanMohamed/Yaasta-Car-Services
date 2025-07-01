<template>
  <footer class="relative overflow-hidden">
    <div class="pt-4 mt-12 md:pt-8 md:mt-16 bg-gray-950">
      <div
        class="containerClass text-center text-gray-50 rounded-tr grid place-items-center"
      >
        <NuxtLink :to="localePath('/')" class="flex gap-2 items-center">
          <p>Yastaa</p>
          <NuxtImg
            src="logoWhite.webp"
            placeholder
            loading="lazy"
            alt="img"
            class="w-8 h-8 rounded-xl shadow-lg active:rotate-12 focus:rotate-12 hover:rotate-12 transition-all duration-300"
          />
        </NuxtLink>
        <div
          class="my-4 flex flex-col md:flex-row gap-4 items-center flex-wrap font-medium text-base capitalize"
        >
          <NuxtLink
            :to="localePath('/')"
            class="pb-1 hover:scale-110 active:scale-110 transition-all duration-300 hover:text-greenColor active:text-greenColor hover:border-b-greenColor active:border-b-greenColor"
          >
            {{ $t("header.home") }}</NuxtLink
          >
          <hr class="w-[2px] h-6 hidden md:inline-block bg-db rounded-2xl" />
          <NuxtLink
            :to="localePath('/#download')"
            class="pb-1 hover:scale-110 active:scale-110 transition-all duration-300 hover:text-greenColor active:text-greenColor hover:border-b-greenColor active:border-b-greenColor"
            >{{ $t("header.download") }}</NuxtLink
          >
          <hr class="w-[2px] h-6 hidden md:inline-block bg-db rounded-2xl" />
          <NuxtLink
            :to="localePath('/contact-us')"
            class="pb-1 hover:scale-110 active:scale-110 transition-all duration-300 hover:text-greenColor active:text-greenColor hover:border-b-greenColor active:border-b-greenColor"
            >{{ $t("header.contact") }}</NuxtLink
          >
          <hr class="w-[2px] h-6 hidden md:inline-block bg-db rounded-2xl" />
          <NuxtLink
            :to="localePath('/#about')"
            class="pb-1 hover:scale-110 active:scale-110 transition-all duration-300 hover:text-greenColor active:text-greenColor hover:border-b-greenColor active:border-b-greenColor"
            >{{ $t("header.about") }}</NuxtLink
          >
          <hr class="w-[2px] h-6 hidden md:inline-block bg-db rounded-2xl" />
          <NuxtLink
            :to="localePath('/Privacy-policy')"
            class="pb-1 hover:scale-110 active:scale-110 transition-all duration-300 hover:text-greenColor active:text-greenColor hover:border-b-greenColor active:border-b-greenColor"
            >{{ $t("Privacy-policy") }}</NuxtLink
          >
        </div>
        <p class="text-db font-medium text-base py-4 max-w-[40rem]">
          {{ $t("footer.para") }}
        </p>
        <NuxtLink
          to="https://www.megatron-soft.com/en"
          aria-label="link"
          class="transition-all duration-300 hover:border-b-white border-b-transparent border-b"
          >{{ $t("Made By Megatron") }}</NuxtLink
        >
      </div>
      <div
        class="flex gap-2 md:gap-4 items-center"
        :class="locale === 'en' ? 'flex-row-reverse' : 'flex-row'"
      >
        <svg
          class="w-full h-full hidden md:inline-block"
          viewBox="0 0 587 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M587 0.000488281H52C23.2812 0.000488281 0 23.2817 0 52.0005H587V0.000488281Z"
            fill="#1F2937"
          />
        </svg>
        <svg
          class="w-full h-full md:hidden inline-block"
          viewBox="0 0 93 93"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M93 0V0C41.6375 0 0 41.6375 0 93V93H93V0Z" fill="#111827" />
        </svg>

        <div class="flex gap-2 md:gap-4 items-center cursor-pointer">
          <Icon
            name="mdi:whatsapp"
            class="hover:text-greenColor hover:rotate-45 active:rotate-45 active:text-greenColor transition-all duration-300 text-gray-50"
            size="2rem"
          />
          <Icon
            name="mdi:telegram"
            class="hover:text-greenColor hover:rotate-45 active:rotate-45 active:text-greenColor transition-all duration-300 text-gray-50"
            size="2rem"
          />
          <Icon
            name="teenyicons:facebook-outline"
            class="hover:text-greenColor hover:rotate-45 active:rotate-45 active:text-greenColor transition-all duration-300 text-gray-50"
            size="2rem"
          />
          <Icon
            name="mdi:instagram"
            class="hover:text-greenColor hover:rotate-45 active:rotate-45 active:text-greenColor transition-all duration-300 text-gray-50"
            size="2rem"
          />
        </div>
        <svg
          class="w-full h-full hidden md:inline-block"
          viewBox="0 0 587 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0.000488281H535C563.719 0.000488281 587 23.2817 587 52.0005H0V0.000488281Z"
            fill="#1F2937"
          />
        </svg>
        <svg
          class="w-full h-full md:hidden inline-block"
          viewBox="0 0 93 93"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 0C51.3625 0 93 41.6375 93 93H0V0Z" fill="#111827" />
        </svg>
      </div>
    </div>
    <div
      style="clip-path: polygon(43% 3%, 100% 0, 100% 99%, 0 100%, 0 45%)"
      class="absolute bg-gray-950 z-10 hidden md:inline-block top-0 left-0 w-full h-24"
    ></div>
    <NuxtImg
      src="/images/footer/2.webp"
      placeholder
      loading="lazy"
      alt="img"
      class="absolute bg-gray-950 z-10 md:hidden inline-block top-0 left-0 w-full h-16"
    />
  </footer>
</template>

<script setup>
const localePath = useLocalePath();
const { locale } = useI18n();
</script>
