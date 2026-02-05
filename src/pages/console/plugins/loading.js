import { hussar_t } from 'hussar-i18n';
export default {
  install(Vue) {
    let loading = null;
    Vue.prototype.$openLoading = (text) => {
      loading = Vue.prototype.$loading({
        lock: true,
        text: text || hussar_t({ key: 'importMsg.importMessage', fallbackStr: '正在导入中，请稍后操作。' }),
        background: 'rgba(0, 0, 0, 0.4)',
        customClass: 'loadingClass'
      });
    };
    Vue.prototype.$closeLoading = () => {
      if (loading) {
        loading.close();
      }
    };
  }
};
