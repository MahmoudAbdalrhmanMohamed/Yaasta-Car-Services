<template>
  <div>
    <UiHomeComponent />
    <DelayHydration>
      <LazyUiHomeSecondSection class="overflow-x-hidden" />
      <LazyUiHomeThridSection class="overflow-x-hidden" />
      <LazyUiHomeFourthSection class="overflow-x-hidden" />
      <LazyUiHomeFivthSection class="overflow-x-hidden" />
      <LazyUiHomeFormComponent class="overflow-x-hidden" />
    </DelayHydration>
  </div>
</template>
<script setup>
import { useI18n } from "vue-i18n";

const { t, locale } = useI18n();

useSeoMeta({
  title: t("seoMega.home.title"),
  description: t("seoMega.home.description"),
  ogTitle: t("seoMega.home.title"),
  ogDescription: t("seoMega.home.description"),
  ogUrl: `https://www.megatron-soft.com/${locale.value}`,
  twitterTitle: t("seoMega.home.title"),
  twitterDescription: t("seoMega.home.description"),
  twitterImage: "https://www.megatron-soft.com/logo.svg",
  twitterCard: "summary",
  ogImage: "https://www.megatron-soft.com/logo.svg",
  ogSiteName: `https://www.megatron-soft.com/${locale.value}`,
  ogImageAlt: t("seoMega.home.title"),
  ogImageHeight: "350",
  ogImageWidth: "350",
  ogImageType: "image/svg+xml",
  ogType: "image/svg+xml",
});
</script>
