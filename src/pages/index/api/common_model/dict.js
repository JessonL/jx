import { hussarRequest } from 'hussar-base';
// import { PREFIX } from '#/prefixCommon';
/**
 * 根据类型获取字典详细
 */
export function GET_DICT_BY_TYPE(data) {
  return hussarRequest.get(`/dicFront/selectListByTypeName`, data);
}
/**
 * 根据类型获取字典详细
 */
export function GET_LEVEL_DICT_BY_TYPE(data) {
  return hussarRequest.get(`/dicFront/getLevelDictByTypeName`, data);
}
/**
 * 根据类型获取所有字典详细
 */
export function GET_DICT_BY_TYPES(data) {
  return hussarRequest.get(`/dicFront/getDictVosByTypeNames`, data);
}
/**
 * 根据类型获取所有多级字典详细
 */
export function GET_LEVEL_DICT_BY_TYPES(data) {
  return hussarRequest.get(`/dicFront/getDictLevelTreeVosByTypeNames`, data);
}
