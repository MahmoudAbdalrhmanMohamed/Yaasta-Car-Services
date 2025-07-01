<template>
  <div class="grid-cols-12">
    <div class="contents">
      <ul
        class="text-gray-50 font-semibold text-base text-center flex justify-center xl:grid xl:grid-cols-5 items-center col-span-8 gap-4 xl:gap-2"
      >
        <li>
          <nuxt-link
            class="text-nowrap hover:text-greenColor hover:border-b-greenColor active:text-greenColor focus:border-b-greenColor active:border-b-greenColor active:text-lg focus:text-lg hover:text-lg transition-all duration-300"
            :to="localePath('/')"
            >{{ $t("header.home") }}</nuxt-link
          >
        </li>
        <li>
          <nuxt-link
            class="hover:text-greenColor scroll-smooth hover:border-b-greenColor active:text-greenColor focus:border-b-greenColor active:border-b-greenColor active:text-lg focus:text-lg hover:text-lg transition-all duration-300"
            :to="localePath('/#download')"
            >{{ $t("header.download") }}</nuxt-link
          >
        </li>
        <li>
          <nuxt-link
            class="hover:text-greenColor hover:border-b-greenColor active:text-greenColor focus:border-b-greenColor active:border-b-greenColor active:text-lg focus:text-lg hover:text-lg transition-all duration-300"
            :to="localePath('/contact-us')"
            >{{ $t("header.contact") }}</nuxt-link
          >
        </li>
        <li>
          <nuxt-link
            class="hover:text-greenColor hover:border-b-greenColor active:text-greenColor focus:border-b-greenColor active:border-b-greenColor active:text-lg focus:text-lg hover:text-lg transition-all duration-300"
            :to="localePath('/#about')"
            >{{ $t("header.about") }}</nuxt-link
          >
        </li>
        <li>
          <nuxt-link
            class="hover:text-greenColor hover:border-b-greenColor active:text-greenColor focus:border-b-greenColor active:border-b-greenColor active:text-lg focus:text-lg hover:text-lg transition-all duration-300"
            :to="localePath('/Privacy-policy')"
            >{{ $t("Privacy-policy") }}</nuxt-link
          >
        </li>
      </ul>
    </div>
    <div
      class="text-nowrap flex items-center gap-4 col-span-2 col-start-11 justify-self-end"
    >
      <NuxtLink
        :to="localePath('/#workshop')"
        class="hover:scale-110 bg-gray-50 transition-all duration-300 hover:bg-greenColor cursor-pointer hover:border-transparent hover:text-white border-[0.5px] border-gray-200 rounded-xl py-3 px-6"
      >
        {{ $t("header.service") }}
      </NuxtLink>
      <NuxtLink
        class="cursor-pointer hover:text-greenColor hover:border-b-greenColor active:text-greenColor focus:border-b-greenColor active:border-b-greenColor active:text-lg focus:text-lg hover:text-lg flex items-center gap-1 text-gray-50 transition-all duration-300 hover:scale-110 hover:rotate-12"
        :to="switchLocale(locale === 'ar' ? 'en' : 'ar')"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            d="M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2m-5.15 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56M14.34 14H9.66c-.1-.66-.16-1.32-.16-2s.06-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2M12 19.96c-.83-1.2-1.5-2.53-1.91-3.96h3.82c-.41 1.43-1.08 2.76-1.91 3.96M8 8H5.08A7.92 7.92 0 0 1 9.4 4.44C8.8 5.55 8.35 6.75 8 8m-2.92 8H8c.35 1.25.8 2.45 1.4 3.56A8 8 0 0 1 5.08 16m-.82-2C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2M12 4.03c.83 1.2 1.5 2.54 1.91 3.97h-3.82c.41-1.43 1.08-2.77 1.91-3.97M18.92 8h-2.95a15.7 15.7 0 0 0-1.38-3.56c1.84.63 3.37 1.9 4.33 3.56M12 2C6.47 2 2 6.5 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2"
          />
        </svg>
        <p>{{ $t("lang") }}</p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
const localePath = useLocalePath();
const { locale } = useI18n();
const switchLocale = useSwitchLocalePath();
</script>
