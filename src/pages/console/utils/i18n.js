import { setCacheActiveLang, initVueI18n, initUseI18nInternat, } from 'hussar-i18n';
import { caching } from 'hussar-utils';
import { useI18nInternat } from '@/utils/useI18n';
import enLocale from 'element-ui/lib/locale/lang/en';
import zhLocale from 'element-ui/lib/locale/lang/zh-CN';

import ictLangZh from '@/assets/incrementalLanguages/zh';
import ictLangEn from '@/assets/incrementalLanguages/en';
const zh = { ...ictLangZh, ...zhLocale };
const en = { ...ictLangEn, ...enLocale };
setCacheActiveLang({ lang: 'zh-CN' });
caching.local.set('langActive', 'zh-CN');
initVueI18n(zh, en);

initUseI18nInternat(useI18nInternat);
