import { caching } from "hussar-base";
function setTcodeForHref(href) {
  const tcodeInCache = caching.local.get("tcode");
  if (tcodeInCache) {
    href = href + "&tcode=" + tcodeInCache;
  }
  return href;
}

export async function insertStyle(cssText, id, pkgName) {
  return new Promise(async (resolve) => {
    const styleElement = document.createElement("style");
    styleElement.type = "text/css";
    styleElement.id = id;

    let headElement = document.head || document.getElementsByTagName("head")[0];

    styleElement.appendChild(document.createTextNode(cssText));

    // 获取<head>元素的第一个子元素
    const firstChild = headElement.firstChild;
    // 将<style>标签插入到<head>元素的开头位置
    headElement.insertBefore(styleElement, firstChild);
    resolve();
  });
}

export function getCssHref() {
  const API = process.env.VUE_APP_HUSSAR_DEFAULT_API;
  const pageType = process.env.VUE_APP_PAGE_TYPE;
  return setTcodeForHref(
    API + "/themeConfig/getThemeConfigCss.css?themeId=&type=" + pageType
  );
}

// 使用 fetch 或其他方法获取样式文本
export function getCss() {
  const cssHref = getCssHref();
  return new Promise(async (resolve, reject) => {
    fetch(cssHref)
      .then((res) => {
        resolve(res.text());
      })
      .catch(() => {
        // eslint-disable-next-line prefer-promise-reject-errors
        reject(null);
      });
  });
}
