import { loadBaseComponent } from '@/pages/index/utils/parseModule';

export const handlerNeedLoadBaseComponent = (payload) => {
  if (payload.message === 'needLoadBaseComponent') {
    loadBaseComponent(payload.data.code).then((res) => {
      payload.data.resolve(res);
    });
  }
};
