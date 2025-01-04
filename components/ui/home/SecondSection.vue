<template>
  <section
    id="about"
    class="shadow-b-xl overflow-hidden flex flex-col-reverse md:grid md:grid-cols-2 containerClass gap-8 my-8"
  >
    <div class="relative h-[255px] md:h-[500px] grid place-items-center">
      <NuxtImg
        src="images/second/1.webp"
        class="rounded-full aspect-square absolute w-[196px] md:w-[360px] left-0 sm:left-[20%] md:left-0"
        placeholder
        loading="lazy"
        alt="img"
      />
      <NuxtImg
        src="images/second/2.webp"
        class="rounded-full aspect-square absolute w-[118px] md:w-[217px] top-0 right-0 sm:right-[20%] md:right-0"
        placeholder
        loading="lazy"
        alt="img"
      />
      <NuxtImg
        src="images/second/3.webp"
        class="rounded-full aspect-square absolute w-[118px] md:w-[217px] bottom-0 right-0 sm:right-[20%] md:right-0"
        placeholder
        loading="lazy"
        alt="img"
      />
      <div
        class="bg-gray-100 w-[242px] h-[242px] md:w-[300px] md:h-[300px] rounded-full"
      ></div>
    </div>
    <div class="my-auto space-y-4">
      <h2 class="font-bold text-gray-950 text-2xl">
        {{ $t("second.head") }}
      </h2>
      <p class="text-gray-800 font-medium text-base md:text-xl">
        {{ $t("second.para") }}
      </p>
    </div>
  </section>
</template>
