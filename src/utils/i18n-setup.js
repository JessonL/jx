import Vue from 'vue';
import ElementLocale from 'element-ui/lib/locale';
import enLocale from 'element-ui/lib/locale/lang/en';
import zhLocale from 'element-ui/lib/locale/lang/zh-CN';
import { loadI18nMessagesAsync, initI18n, initI18n_public, loadI18nMessagesAsync_public } from '@hussar/app-core-share';
// import hussarI18nPlugin, { i18n, setI18nLanguage, setCacheLangMessages, getCacheLangMessages } from './i18n-plugin';
import hussarI18nPlugin, { i18n, getCacheActiveLang } from '@hussar/plugin-i18n';

Vue.use(hussarI18nPlugin, {
  i18n: {
    messages: {
      'en-US': {
        // ...enLocale,
      },
      'zh-CN': {
        // ...zhLocale,
      },
    },
  },
});

ElementLocale.i18n((key, value) => i18n.t(key, value));
export const loadLanguageAsync = loadI18nMessagesAsync;
export const loadLanguageAsync_public = loadI18nMessagesAsync_public;
// loadLanguageAsync('zh_CN');
// getCacheActiveLang().then((lang) => {
//   loadLanguageAsync(lang || 'zh-CN');
// });

window.changeLang = loadLanguageAsync;

export { i18n, initI18n, initI18n_public };
