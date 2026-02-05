import { hussarRequest } from 'hussar-base';
// 发起签署
export function contractSend(data) {
  return hussarRequest.post('/hussarBase/elect/signature/contractSend', data);
}
// 获取合同签署页面链接
export function contractSignPageLink(data) {
  return hussarRequest.post('/hussarBase/elect/signature/contractSignPageLink', data);
}
// 获取合同浏览页面链接
export function contractPageLink(data) {
  return hussarRequest.post('/hussarBase/elect/signature/contractPageLink', data);
}
