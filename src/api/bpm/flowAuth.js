import { hussarRequest, UtilsIndex } from 'hussar-base';
import { ATROUTER } from '@/utils/Constants';

/**
 * 获取根据表单ID与流程标识获取相应工作流权限配置
 */
export function getAllAuthConfigs(data) {
  const params = data;
  // 截取出routeName(没有拼接服务标识的)
  if (data && data.formName) {
    const routerName = data.formName.split(ATROUTER)[1] || data.formName;
    params.formName = routerName;
  }
  if (data && !data.taskId) {
    params.taskId = UtilsIndex.getQueryObject().taskId;
  }
  return hussarRequest.postJson('/flowAuth/getAllAuthConfigs', params);
}

/**
 * 获取根据表单ID与流程标识获取相应工作流权限配置
 */
export function getOnlineConfig() {
  return hussarRequest.get('/bpmPublic/publicProcess/getModifyConfigurationOnline');
}
