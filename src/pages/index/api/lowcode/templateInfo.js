import { hussarRequest } from 'hussar-base';

// 获取模板选项
export function getTemplates(data) {
  return hussarRequest.postJson('/printTemplate/getTemplates', data);
}
