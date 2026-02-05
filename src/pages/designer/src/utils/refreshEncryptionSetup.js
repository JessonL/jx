import { setCustomResponseCodeHandler } from 'hussar-base';
import { hussar_t } from 'hussar-i18n';
export default function refreshEncryptionSetup(app) {
  // 注册自定义响应码 4106 的响应处理器，刷新密钥数据但不重发请求，只提示用户重新操作
  setCustomResponseCodeHandler(4106, function(response) {
    app.$message({ type: 'error', message: hussar_t({ key: 'axiosMsg.reLogin', fallbackStr: '页面信息已过期，请重新登录！' }) });
    app.$store.dispatch('getBaseDataEncryption');
    throw new Error(hussar_t({ key: 'axiosMsg.request', fallbackStr: '请求' }) + ` ${response.config.url} ` + hussar_t({ key: 'axiosMsg.requestFail', fallbackStr: '解密失败：页面信息已过期，请重新登录！' }));
  });
}
