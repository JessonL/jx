import Vue from 'vue';
import hussarConfigBrandPlugin, {
  getBrandData
} from '@hussar/plugin-config-brand';

Vue.use(hussarConfigBrandPlugin);
getBrandData()
  .then((data) => {
    window.tokenName = data?.tokenName || window.tokenName;
  })
  .catch(() => {});
