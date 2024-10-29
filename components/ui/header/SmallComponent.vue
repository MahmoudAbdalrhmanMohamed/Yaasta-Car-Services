<template>
  <div class="overflow-hidden">
    <transition name="menu">
      <Icon
        name="material-symbols:format-list-bulleted"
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
          class="overflow-hidden font-bold bg-backgroundHeader top-0 z-[60] *:transition justify-evenly text-[24px] items-center *:duration-300 *:w-fit absolute min-h-full min-w-[70vw] flex flex-col text-white"
        >
          <li
            class="hover:scale-110 active:scale-110 focus:scale-110 hover:text-greenColor hover:border-b-greenColor active:text-greenColor focus:border-b-greenColor active:border-b-greenColor"
            @click="
              show = !show;
              hidden = 'overflow-y-auto';
            "
          >
            <nuxt-link :to="localePath('/')">{{ $t("header.home") }}</nuxt-link>
          </li>
          <li
            class="hover:scale-110 active:scale-110 focus:scale-110 hover:text-greenColor hover:border-b-greenColor active:text-greenColor focus:border-b-greenColor active:border-b-greenColor"
            @click="
              show = !show;
              hidden = 'overflow-y-auto';
            "
          >
            <nuxt-link to="/">{{ $t("header.download") }}</nuxt-link>
          </li>
          <li
            class="hover:text-greenColor hover:border-b-greenColor active:text-greenColor focus:border-b-greenColor active:border-b-greenColor hover:scale-110 active:scale-110 focus:scale-110"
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
            class="hover:scale-110 active:scale-110 focus:scale-110 hover:text-greenColor hover:border-b-greenColor active:text-greenColor focus:border-b-greenColor active:border-b-greenColor"
            @click="
              show = !show;
              hidden = 'overflow-y-auto';
            "
          >
            <nuxt-link :to="localePath('/about-us')">{{
              $t("header.about")
            }}</nuxt-link>
          </li>
          <li
            @click="
              show = !show;
              hidden = 'overflow-y-auto';
            "
          >
            <div
              class="flex flex-col items-center gap-4 col-span-2 col-start-11 justify-self-end"
            >
              <div
                class="hover:scale-110 bg-gray-800 transition-all duration-300 hover:bg-greenColor cursor-pointer hover:border-transparent hover:text-white border-[0.5px] border-gray-200 rounded-xl py-3 px-6"
              >
                {{ $t("header.service") }}
              </div>
              <NuxtLink
                class="hover:text-greenColor hover:border-b-greenColor active:text-greenColor focus:border-b-greenColor active:border-b-greenColor flex items-center gap-1 text-gray-50 transition-all duration-300 hover:scale-110 hover:rotate-12"
                :to="switchLocale(locale === 'ar' ? 'en' : 'ar')"
              >
                <Icon name="mdi:web" size="2rem" />
                <p>{{ $t("lang") }}</p>
              </NuxtLink>
            </div>
          </li>
        </ul>
      </transition>
      <Icon
        name="material-symbols:close-rounded"
        size="2rem"
        :class="locale === 'ar' ? 'left-4' : 'right-4'"
        class="cursor-pointer my-auto text-white hover:text-greenColor focus:text-greenColor active:text-greenColor transition-all duration-300 hover:scale-110 active:scale-110 focus:scale-110 z-[60] absolute top-4"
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
const switchLocale = useSwitchLocalePath();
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
