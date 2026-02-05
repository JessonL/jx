export default function () {
  return {
    pageScript: Number(process.env.VUE_APP_FEATURE_PAGE_SCRIPT),
  };
}
