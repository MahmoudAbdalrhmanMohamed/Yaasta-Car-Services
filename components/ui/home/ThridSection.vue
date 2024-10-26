<template>
  <section class="my-16">
    <h3 class="containerClass text-textBlue font-bold text-2xl text-center">
      وقتك ثمين، لذلك نجعل صيانة سيارتك أسرع.
    </h3>
    <div
      class="containerClass grid place-items-center grid-cols-1 md:grid-cols-2 semi:grid-cols-3 gap-4 my-8"
    >
      <div class="flex flex-col gap-4 justify-center items-center text-center">
        <div class="relative w-[250px] h-[250px] rounded-full">
          <div class="absolute w-full h-full rounded-full bg-gray-300"></div>
          <video
            src="/images/thrid/car.webm"
            class="w-[250px] aspect-square relative z-10"
            autoplay
            muted
            playsinline
            loop
            preload="none"
          ></video>
        </div>
        <div class="space-y-2">
          <p class="text-textBlue font-bold text-lg">
            حلول سريعة وموثوقة لسيارتك
          </p>
          <p class="text-gray-700 text-base max-w-60">
            المنصة المثالية التي تجمع بين أصحاب السيارات ومقدمي الخدمات في مكان
            واحد.
          </p>
        </div>
      </div>
      <div class="flex flex-col gap-4 justify-center items-center text-center">
        <video
          src="/images/thrid/map.webm"
          class="w-[250px] aspect-square rounded-full"
          autoplay
          muted
          playsinline
          loop
          preload="none"
        ></video>
        <div class="space-y-2">
          <p class="text-textBlue font-bold text-lg">
            حلول سياراتك في متناول يدك
          </p>
          <p class="text-gray-700 text-base max-w-60">
            حدد موقعك و نوع الخدمة التي تحتاجها، وسنقدم لك قائمة بأفضل الورشات
            القريبة.
          </p>
        </div>
      </div>
      <div
        class="md:row-span-2 semi:row-span-1 justify-self-center flex flex-col gap-4 justify-center items-center text-center"
      >
        <div class="relative w-[250px] h-[250px] rounded-full">
          <div class="absolute w-full h-full rounded-full bg-gray-300"></div>
          <video
            src="/images/thrid/ai.webm"
            class="w-[250px] aspect-square relative z-10"
            autoplay
            muted
            playsinline
            loop
            preload="none"
          ></video>
        </div>
        <div class="space-y-2">
          <p class="text-textBlue font-bold text-lg">
            مساعدك الذكي على مدار الساعة
          </p>
          <p class="text-gray-700 text-base max-w-60">
            مستعد لمساعدتك في أي وقت, اشرح إليه مشكلتك، وسيزودك بأفضل الحلول
            المقترحة.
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
          src="images/thrid/test.png"
          format="webp"
          placeholder
        />
      </div>
      <div
        class="mx-4 md:mx-8 bg-gray-50 space-y-[10px] py-7 px-4 md:py-14 md:px-6 border-2 text-center md:text-start rounded-[20px] border-gray-200"
      >
        <h4 class="text-textBlue font-bold text-2xl">من هو مساعدك الذكي؟</h4>
        <p class="text-[20px] leading-[30px] text-gray-800 font-medium">
          هو خبير السيارات الافتراضي الذي يعمل على مدار الساعة. باستخدام أحدث
          تقنيات الذكاء الاصطناعي، يمكن لمساعدنا الذكي تشخيص أعطال سيارتك بدقة
          متناهية. بمجرد وصفك للمشكلة، سيقدم لك المساعد مجموعة من الحلول
          المقترحة، ويساعدك في تحديد الورشة الأنسب لإصلاح سيارتك.
        </p>
        <p class="text-[20px] leading-[30px] text-gray-800 font-medium">
          ستطيع مساعدنا الذكي تحسين قدرته على فهم استفساراتك وتقديم إجابات أكثر
          دقة مع مرور الوقت. نحن نعمل باستمرار على تطوير مساعدنا الذكي لضمان
          حصولك على أفضل تجربة ممكنة.
        </p>
      </div>
    </div>
  </section>
</template>
