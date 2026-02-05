import { registerNocode } from 'hussar-nocode-app';
registerNocode();
// 注冊微应用和低代码微应用
if (window.env.VUE_APP_APP_TYPE === 'main') {
  import('hussar-micro-app').then(res => {
    const { registerLowCodeMicro, registerMicro } = res;
    registerLowCodeMicro();
    registerMicro();
  });
}
