<template>
  <section class="my-16 overflow-x-hidden">
    <h3 class="containerClass text-gray-950 font-bold text-2xl text-center">
      {{ $t("thrid.head") }}
    </h3>
    <div
      class="containerClass grid items-start justify-center grid-cols-1 md:grid-cols-2 semi:grid-cols-3 gap-4 my-8"
    >
      <div class="flex flex-col gap-4 justify-center items-center text-center">
        <div class="relative w-[250px] h-[250px] rounded-full">
          <div class="absolute w-full h-full rounded-full bg-gray-100"></div>
          <video
            src="/images/thrid/car.webm"
            class="w-full aspect-square relative z-10"
            autoplay
            muted
            playsinline
            loop
            preload="none"
          ></video>
        </div>
        <div class="space-y-2">
          <p class="text-gray-950 font-bold text-lg">
            {{ $t("thrid.e1.head") }}
          </p>
          <p class="text-gray-700 text-base max-w-60">
            {{ $t("thrid.e1.para") }}
          </p>
        </div>
      </div>
      <div class="flex flex-col gap-4 justify-center items-center text-center">
        <div class="relative w-[250px] h-[250px] rounded-full">
          <div class="absolute -z-10 w-full h-full rounded-full bg-gray-100"></div>
          <video
            src="/images/thrid/map.webm"
            class="w-full aspect-square rounded-full"
            autoplay
            muted
            playsinline
            loop
            preload="none"
          ></video>
        </div>

        <div class="space-y-2">
          <p class="text-gray-950 font-bold text-lg">
            {{ $t("thrid.e3.head") }}
          </p>
          <p class="text-gray-700 text-base max-w-60">
            {{ $t("thrid.e3.para") }}
          </p>
        </div>
      </div>
      <div
        class="md:row-span-2 semi:row-span-1 justify-self-center flex flex-col gap-4 justify-center items-center text-center"
      >
        <div class="relative w-[250px] h-[250px] rounded-full">
          <div class="absolute w-full h-full rounded-full bg-gray-100"></div>
          <video
            src="/images/thrid/ai.webm"
            class="w-full aspect-square relative z-10"
            autoplay
            muted
            playsinline
            loop
            preload="none"
          ></video>
        </div>
        <div class="space-y-2">
          <p class="text-gray-950 font-bold text-lg">
            {{ $t("thrid.e2.head") }}
          </p>
          <p class="text-gray-700 text-base max-w-60">
            {{ $t("thrid.e2.para") }}
          </p>
        </div>
      </div>
    </div>
    <div class="grid md:grid-cols-2 gap-4 md:gap-0">
      <div class="relative order-1 md:order-none">
        <NuxtImg
          loading="lazy"
          alt="img"
          class="aspect-[4/3] md:aspect-auto md:h-full mx-auto md:mx-0 w-full md:w-[400px] lg:w-[696px]"
          src="images/thrid/test.webp"
          placeholder
        />
      </div>
      <div
        class="h-fit self-center mx-4 md:mx-16 bg-gray-50 space-y-[10px] py-7 px-4 md:py-14 md:px-6 border-2 text-center md:text-start rounded-[20px] border-gray-200"
      >
        <h4 class="text-gray-950 font-bold text-2xl">
          {{ $t("thrid.h4.head") }}
        </h4>
        <p class="text-[20px] leading-[30px] text-gray-800 font-medium">
          {{ $t("thrid.h4.para1") }}
        </p>
        <p class="text-[20px] leading-[30px] text-gray-800 font-medium">
          {{ $t("thrid.h4.para2") }}
        </p>
      </div>
    </div>
  </section>
</template>
