<template>
  <div class="grid-cols-12">
    <div class="contents">
      <ul
        class="text-gray-50 font-semibold text-base text-center grid grid-cols-4 items-center col-span-8 gap-2"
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
            class="hover:text-greenColor hover:border-b-greenColor active:text-greenColor focus:border-b-greenColor active:border-b-greenColor active:text-lg focus:text-lg hover:text-lg transition-all duration-300"
            :to="localePath('/')"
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
            :to="localePath('/about-us')"
            >{{ $t("header.about") }}</nuxt-link
          >
        </li>
      </ul>
    </div>
    <div
      class="text-nowrap flex items-center gap-4 col-span-2 col-start-11 justify-self-end"
    >
      <div
        class="hover:scale-110 bg-gray-50 transition-all duration-300 hover:bg-greenColor cursor-pointer hover:border-transparent hover:text-white border-[0.5px] border-gray-200 rounded-xl py-3 px-6"
      >
        {{ $t("header.service") }}
      </div>
      <NuxtLink
        class="cursor-pointer hover:text-greenColor hover:border-b-greenColor active:text-greenColor focus:border-b-greenColor active:border-b-greenColor active:text-lg focus:text-lg hover:text-lg flex items-center gap-1 text-gray-50 transition-all duration-300 hover:scale-110 hover:rotate-12"
        :to="switchLocale(locale === 'ar' ? 'en' : 'ar')"
      >
        <Icon name="mdi:web" size="2rem" />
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
