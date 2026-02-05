/* 从后端获取主题css */
import store from '@/pages/index/store';
import postcss from 'postcss';
import scopify from 'postcss-scopify';
import { InitThemeVars } from 'ThemeBase';

function getQueryObject(url) {
  url = url == null ? window.location.href : url;
  const search = url.substring(url.lastIndexOf('?') + 1);
  const obj = {};
  const reg = /([^?&=]+)=([^?&=]*)/g;
  search.replace(reg, (rs, $1, $2) => {
    const name = decodeURIComponent($1);
    let val = decodeURIComponent($2);
    val = String(val);
    obj[name] = val;
    return rs;
  });
  return obj;
}

function getTCodeFromURL() {
  const params = getQueryObject();
  return params.tcode;
}

function getLocalCacheBy(key) {
  if (process.env.VUE_APP_CACHING_NAMESPACE) {
    const data = localStorage.getItem(process.env.VUE_APP_CACHING_NAMESPACE) ? JSON.parse(localStorage.getItem(process.env.VUE_APP_CACHING_NAMESPACE)) : {};
    return data[key];
  }
  return localStorage.getItem(key) ? JSON.parse(localStorage.getItem(key)) : null;
}

function getTCodeFromLocalCache() {
  return getLocalCacheBy('tcode');
}

function getToken() {
  return getLocalCacheBy(process.env.VUE_APP_TOKEN_NAME);
}

function getTcode() {
  return getTCodeFromLocalCache() || getTCodeFromURL();
}

function setTcodeForHref(href) {
  const tcodeInCache = getTCodeFromLocalCache();
  const tcodeInUrl = getTCodeFromURL();
  if (tcodeInUrl) {
    href = href + '&tcode=' + tcodeInUrl;
  } else if (tcodeInCache && getToken()) {
    href = href + '&tcode=' + tcodeInCache;
  }
  return href;
}

export async function insertStyle(cssText, id, pkgName) {
  return new Promise(async (resolve) => {
    const styleElement = document.createElement('style');
    styleElement.type = 'text/css';
    styleElement.id = id;

    let headElement = document.head || document.getElementsByTagName('head')[0];

    const postcssVars = require('postcss-simple-vars')();
    let processorModal = null;
    // 若为子应用，css前面需加上子应用的标识
    if (process.env.VUE_APP_APP_TYPE === 'child') {
      processorModal = postcss([postcssVars, scopify(`div[data-qiankun="${pkgName}"]`)]);
      const childAppId = `#${pkgName}`;
      headElement = document.querySelector(`${childAppId} qiankun-head`);
      try {
        cssText = await processorModal.process(cssText);
      } catch (e) {
        console.error('主题css转换出错,主题sql语法问题:', e);
      }
    } else {
      // 非主子应用时，仅做主题语法校验，即使出错也继续使用
      processorModal = postcss([postcssVars, scopify(`div[data-main="${pkgName}"]`)]);
      try {
        await processorModal.process(cssText);
      } catch (e) {
        console.error('主题css转换出错,主题sql语法问题:', e);
      }
    }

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
  return setTcodeForHref(API + '/themeConfig/getThemeConfigCss.css?themeId=&type=' + pageType);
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
// 加载主题
export function getScheme() {
  // 设置页面类型，移动端需要设置成MobilePage
  store.commit('ThemeBaseStore/setCurrentPageType', window.appPageType);
  return new Promise(async (resolve, reject) => {
    // 加载主题配置信息
    store.dispatch('HussarThemeConfigStore/loadScheme_server').then((curScheme) => {
      if (curScheme) {
        InitThemeVars(); // 初始化主题样式变量
        resolve(true);
      } else {
        // eslint-disable-next-line prefer-promise-reject-errors
        reject(false);
      }
    }).catch(() => {
      // eslint-disable-next-line prefer-promise-reject-errors
      reject(false);
    });
  });
}
// 加载主题配置是否灰屏
export function getIsGreyScreen() {
  return new Promise(async (resolve, reject) => {
    store.dispatch('getIsGreyScreen').then((isGrey) => {
      if (isGrey) {
        document.getElementsByTagName('html')[0].classList.add('grey-screen');
        resolve(isGrey);
      } else {
        resolve(null);
      }
    }).catch((err) => {
      reject(err);
    });
  });
}
