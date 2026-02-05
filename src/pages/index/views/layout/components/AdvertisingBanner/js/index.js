import { caching } from 'hussar-base';
const userId = caching.local.get('HussarUserId');

/**
 * localStorage 存值
 * @param key
 * @param value 主键id
 */
export function setExpire(key, value) {
  let object = {};
  // 判断localStorage里存没存
  if (caching.local.get(key)) {
    object = JSON.parse(caching.local.get(key));
    if (object[userId]) {
      if (object[userId].filter(item => item === value).length === 0) {
        object[userId].push(value);
        caching.local.set(key, JSON.stringify(object));
      }
    } else {
      object[userId] = [];
      object[userId].push(value);
      caching.local.set(key, JSON.stringify(object));
    }
  } else {
    object[userId] = [];
    object[userId].push(value);
    caching.local.set(key, JSON.stringify(object));
  }
}

/**
 * localStorage 取值
 * @param key
 * @param value
 * @returns {boolean}
 */
export function getExpire(key, value) {
  let val = caching.local.get(key);
  if (!value) {
    return false;
  }
  if (!val) {
    return true;
  }
  val = JSON.parse(val);
  if (val[userId]) {
    return val[userId].filter(item => item === value).length === 0;
  } else {
    return true;
  }
}
