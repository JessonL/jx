import { hussarRequest } from 'hussar-base';
// 发票识别
export function getUploadInvoice(data) {
  return hussarRequest.post('/ai/component/invoice?serverAddress=' + process.env.VUE_APP_AI_PATH, data, { headers: { 'Content-type': 'multipart/form-data' }});
}
