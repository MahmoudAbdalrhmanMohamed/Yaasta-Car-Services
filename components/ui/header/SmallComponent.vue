<template>
  <div class="overflow-hidden">
    <transition name="menu">
      <svg
        @click="test"
        v-if="!show"
        class="cursor-pointer rotate-180 text-gray-50"
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
      >
        <path
          fill="currentColor"
          d="M9 19v-2h12v2zm0-6v-2h12v2zm0-6V5h12v2zM5 20q-.825 0-1.412-.587T3 18t.588-1.412T5 16t1.413.588T7 18t-.587 1.413T5 20m0-6q-.825 0-1.412-.587T3 12t.588-1.412T5 10t1.413.588T7 12t-.587 1.413T5 14m0-6q-.825 0-1.412-.587T3 6t.588-1.412T5 4t1.413.588T7 6t-.587 1.413T5 8"
        />
      </svg>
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
            <nuxt-link :to="localePath('/')">{{
              $t("header.download")
            }}</nuxt-link>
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
