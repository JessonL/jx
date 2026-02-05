import store from './store/index';
import { computed } from 'vue';
import { getQueryString } from './utils/index';

export const useFormType = () => {
  return computed(() => {
    const queryObject = getQueryString();
    if (store.state.formInfo) {
      return store.state.formInfo.formType;
    } else {
      return queryObject.query.formType;
    }
  });
};
