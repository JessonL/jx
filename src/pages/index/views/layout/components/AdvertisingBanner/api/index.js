import { hussarRequest } from 'hussar-base';

/**
 * 横幅广告门户-查询
 */
export function getBannerData(data) {
  return hussarRequest.postJson(`/workstationConfig/sysBannerAdvertisement/getBannerData`, data);
}

/**
 * 横幅广告门户-关闭
 */
export function closeBanner(data) {
  return hussarRequest.postJson(`/workstationConfig/sysBannerAdvertisement/insertOneIgnoreData`, data);
}

/**
 * 门户点击横幅或者广告新增一条记录
 */
export function insertAdBrowsingHistory(data) {
  return hussarRequest.postJson(`/workstationConfig/sysAdBrowsingHistory/insertAdBrowsingHistory`, data);
}
