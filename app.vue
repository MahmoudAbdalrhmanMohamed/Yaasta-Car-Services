<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLoadingIndicator />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
useHead({
  bodyAttrs: {
    class: ["overflow-x-hidden", "font-Cairo", "scroll-smooth"],
    style: {
      "scroll-behavior": "smooth",
    },
  },
});
</script>

<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.3s;
}
.page-enter-from,
.page-leave-to {
  filter: blur(1rem);
  transform: translateX(100px);
}
.page-enter-to,
.page-leave-from {
  filter: blur(0);
  transform: translateX(0);
}
body {
  scroll-behavior: smooth;
}
</style>
