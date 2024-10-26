<template>
  <div>
    <transition name="menu">
      <Icon
        name="mdi:format-list-bulleted"
        size="2rem"
        class="cursor-pointer rotate-180 text-gray-50"
        @click="test"
        v-if="!show"
      />
    </transition>
    <teleport to="#teleports" defer>
      <transition name="fade">
        <ul
          v-if="show"
          :class="locale === 'ar' ? 'left-0' : 'right-0'"
          class="font-bold bg-backgroundHeader top-0 z-[60] *:transition justify-evenly text-[24px] items-center *:duration-300 *:w-fit absolute min-h-full min-w-[50vw] flex flex-col text-gray-800"
        >
          <li
            class="hover:text-whiteColor"
            @click="
              show = !show;
              hidden = 'overflow-y-auto';
            "
          >
            <nuxt-link :to="localePath('/')">{{ $t("header.home") }}</nuxt-link>
          </li>
          <li
            class="hover:text-whiteColor"
            @click="
              show = !show;
              hidden = 'overflow-y-auto';
            "
          >
            <nuxt-link to="/">{{ $t("header.download") }}</nuxt-link>
          </li>
          <li
            class="hover:text-whiteColor"
            @click="
              show = !show;
              hidden = 'overflow-y-auto';
            "
          >
            <nuxt-link :to="localePath('/contact-us')">{{
              $t("header.contact")
            }}</nuxt-link>
          </li>
          <li
            class="hover:text-whiteColor"
            @click="
              show = !show;
              hidden = 'overflow-y-auto';
            "
          >
            <nuxt-link :to="localePath('/about-us')">{{
              $t("header.about")
            }}</nuxt-link>
          </li>
        </ul>
      </transition>
      <Icon
        name="mdi:close"
        size="2rem"
        :class="locale === 'ar' ? 'left-4' : 'right-4'"
        class="cursor-pointer my-auto text-gray-800 z-[60] absolute top-4"
        @click="
          show = !show;
          hidden = 'overflow-y-auto';
        "
        v-if="show"
      />
      <div
        @click="
          show = !show;
          hidden = 'overflow-y-auto';
        "
        v-if="show"
        class="bg-[rgba(0,0,0,0.5)] min-h-full top-0 min-w-full absolute z-50 cursor-pointer backdrop-blur"
      ></div>
    </teleport>
  </div>
</template>

<script setup>
const { locale } = useI18n();
const localePath = useLocalePath();

const test = () => {
  show.value = !show.value;
  hidden.value = "overflow-y-hidden";
  window.scrollTo(0, 0);
};

const show = ref(false);
const hidden = ref("overflow-y-auto");

useHead({
  bodyAttrs: {
    class: hidden,
  },
});
</script>

<style scoped>
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.fade-enter-to,
.fade-leave-from {
  transform: translateX(0);
  opacity: 1;
}
.fade-enter-active,
.fade-leave-active {
  transition: 0.5s;
}
.menu-enter-active {
  transition: 1s;
}

html[lang="ar"] .fade-enter-from,
html[lang="ar"] .fade-leave-to {
  transform: translateX(-100px);
}
html[lang="en"] .fade-enter-from,
html[lang="en"] .fade-leave-to {
  transform: translateX(100px);
}
</style>
