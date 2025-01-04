<template>
  <div>
    <UiHomeComponent />
    <DelayHydration>
      <LazyUiHomeSecondSection />
      <LazyUiHomeThridSection />
      <LazyUiHomeFourthSection />
      <LazyUiHomeFivthSection />
      <LazyUiHomeFormComponent />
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
  ogUrl: `https://www.yaasta.com/${locale.value}`,
  twitterTitle: t("seoMega.home.title"),
  twitterDescription: t("seoMega.home.description"),
  twitterImage: "https://www.yaasta.com/logoWhite.webp",
  twitterCard: "summary",
  ogImage: "https://www.yaasta.com/logoWhite.webp",
  ogSiteName: `https://www.yaasta.com/${locale.value}`,
  ogImageAlt: t("seoMega.home.title"),
  ogImageHeight: "350",
  ogImageWidth: "350",
  ogImageType: "image/webp",
  ogType: "image/webp",
});
</script>
