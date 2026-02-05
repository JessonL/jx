import * as FormAPI from './api/form.api';
import { getQueryString } from './utils/index';
import { MessageBox } from 'element-ui';
import store from './store';
import { ref } from 'vue';
import _ from 'lodash';
import { useMessageBox } from '@hussar/app-core-components';

export const reload = async (router) => {
  const hasMessageBox = ref(false);
  // 切换浏览器tab页
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && !hasMessageBox.value) {
      const queryObject = getQueryString();
      FormAPI.getFormInfo(queryObject.formId)
        .then((res) => {
          if (res.errorCode === 10000) {
            // 新表单类型
            const newFormType = res.data.formType;
            const newFormVersion = res.data.convertVersion;
            const formName = newFormType == 1 ? '流程表单' : '普通表单';
            if (_.isEmpty(store.state.formInfo)) {
              return window.location.reload();
            }
            if (newFormVersion !== store.state.formInfo.convertVersion) {
              hasMessageBox.value = true;
              useMessageBox({
                title: '表单类型变更，请刷新页面',
                content: `当前表单的类型已切换为${formName}，为避免数据丢失，请点击“刷新页面”重新加载。`,
                okText: '刷新页面',
                hiddenCancelButton: true,
                dialogCustomClass: 'n-confirm-dialog-custom-style',
                ok: () => {
                  const params = new URLSearchParams(location.search);
                  const isFreeLayoutForm = location.href.includes('free-layout-form-designer');
                  const path = isFreeLayoutForm ? 'free-layout-form-designer' : 'form-designer';
                  params.set('formType', newFormType);
                  const newUrl = `${location.protocol}//${location.host}${location.pathname}?${params}#/${path}`;
                  history.pushState({}, '', newUrl);
                  hasMessageBox.value = false;
                  window.location.reload();
                },
              });
            }
          } else if (res.errorCode === 11002) {
            router.push({
              path: '/404',
            });
          }
        })
        .catch(() => {});
    }
  });
};
