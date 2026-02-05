import zh from './zh.js';
import en from './en.js';
import bpmZh from '../bpmLanguages/zh.js'
import bpmEn from '../bpmLanguages/en.js'

import { hussarAxiosRequestUtils } from 'hussar-axios-utils';

const langApi = '/hussarBase/langPack/saveLangPack'

const zhLang = { ...bpmZh, ...zh }
const enLang = { ...bpmEn, ...en }

function pushLang(data) {
  return hussarAxiosRequestUtils.postAction(langApi, data).then(res => {
    if (res.success) {
      console.log('推送语言包成功')
    }
  })
}
function flattenObject(obj, prefix = '') {
  let flattened = {};

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      let newKey = prefix ? `${prefix}.${key}` : key;

      if (typeof obj[key] === 'object' && obj[key] !== null) {
        Object.assign(flattened, flattenObject(obj[key], newKey));
      } else {
        flattened[newKey] = obj[key];
      }
    }
  }

  return flattened;
}

const AllZh = flattenObject(zhLang);
const AllEn = flattenObject(enLang);

const langData = {
  en: JSON.stringify(AllEn),
  zh: JSON.stringify(AllZh)
}
// console.log('langDatalangDatalangData', langData)
pushLang(langData)

export { langData }