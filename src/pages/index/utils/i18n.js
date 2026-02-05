import { initVueI18n, initUseI18nInternat, setCacheActiveLang } from 'hussar-i18n';
import { useI18nInternat } from '@/utils/useI18n';
import enLocale from 'element-ui/lib/locale/lang/en';
import zhLocale from 'element-ui/lib/locale/lang/zh-CN';
import { caching } from 'hussar-utils';

import ictLangZh from '@/assets/incrementalLanguages/zh';
import ictLangEn from '@/assets/incrementalLanguages/en';
const zh = { ...ictLangZh, ...zhLocale };
const en = { ...ictLangEn, ...enLocale };
const activeLang = caching.local.get('langActiveIndex');
if (activeLang) {
  setCacheActiveLang({ lang: activeLang });
  caching.local.set('langActive', activeLang);
}
initVueI18n(zh, en);
initUseI18nInternat(useI18nInternat);
