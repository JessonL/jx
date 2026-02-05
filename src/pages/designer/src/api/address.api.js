import { hussarAxiosRequestUtils } from 'hussar-base';
/**
 * 查询指定级别及上级地区的所有数据
 * @param {Object} data
 * @param {number} data.level
 * @returns
 */
export const getRegionInfoByLevel = (data) => {
  return hussarAxiosRequestUtils.getAction('/formdesign/region/getRegionInfoByLevel', data).then((response) => response);
};

/**
 * 根据id查子地区信息
 * @param {Object} data
 * @param {number} data.level
 * @returns
 */
export const getChildrenRegionInfoById = (data) => {
  return hussarAxiosRequestUtils.getAction('/formdesign/region/getChildrenRegionInfoById', data, { loading: true }).then((response) => response);
};

/**
 * 根据地区id集合查地区信息
 * @param {Object} data
 * @param {number} data.level
 * @returns
 */
export const getRegionInfoByIds = (data) => {
  return hussarAxiosRequestUtils.getAction('/formdesign/region/getRegionInfoByIds', data);
};
