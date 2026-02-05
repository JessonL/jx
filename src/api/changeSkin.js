
import { hussarRequest } from 'hussar-base';
import { hussar_t } from "hussar-i18n";

/**
 * 换肤
 */
export function changeskin(data) {
  return new Promise((resolve, reject) => {
    hussarRequest.postForm('/theme/setTheme', data).then(res => {
      resolve(res);
    }).catch((err) => {
      self.$message.error(hussar_t({ key: 'axiosMsg.msg6', fallbackStr: '异常' }));
      reject(err);
    });
  });
}

