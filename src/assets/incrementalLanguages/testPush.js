
import ictLangZh from './zh.js'
import ictLangEn from './en.js'
import { hussarAxiosRequestUtils } from 'hussar-axios-utils';

const langApi = '/hussarBase/langPack/saveLangPack'


export function pushLang(data) {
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

const AllZh = flattenObject(ictLangZh);
const AllEn = flattenObject(ictLangEn);
const langData = {
  en: JSON.stringify(AllEn),
  zh: JSON.stringify(AllZh)
}
// console.log('langDatalangDatalangData', langData)
// pushLang(langData)

export { langData }
