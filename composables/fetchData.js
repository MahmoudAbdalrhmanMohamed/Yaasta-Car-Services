export async function useFetchData(urlParam = "settings") {
  const config = useRuntimeConfig();
  const url = `${config.public.ConstUrl}/${urlParam}`;
  const nuxtApp = useNuxtApp();

  const { data, error } = await useLazyFetch(url, {
    headers: {
      "K-secret": config.public.apiSecret,
    },
    getCachedData: (key) => {
      return nuxtApp.payload.data[key] || nuxtApp.static.data[key];
    },
  });
  if (error.value) {
    console.log("Error fetching data:", error.value);
  } else {
    return { data };
  }
}
