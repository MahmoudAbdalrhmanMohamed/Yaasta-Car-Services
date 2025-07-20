export default defineNuxtPlugin(() => {
  const headers = useRequestHeaders();
  const ua = (headers["user-agent"] || "").toLowerCase();

  const isMobile =
    /iphone|ipad|ipod|android.*mobile|windows phone|blackberry|iemobile/.test(
      ua
    );
  const isTablet = /ipad|android(?!.*mobile)/.test(ua);
  const isDesktop = !isMobile && !isTablet;

  return {
    provide: {
      device: {
        isMobile,
        isTablet,
        isDesktop,
      },
    },
  };
});
