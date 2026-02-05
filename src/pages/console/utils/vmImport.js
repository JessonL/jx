import Vue from 'vue';
import router from '@/pages/console/router/index';
import permission from '@/pages/console/store/permission';
import plugins from '../plugins/index';
import '@/utils/initAxiosConfig';
import '@/utils/checkTenantType';
import { accountingNumFormat, getConfigData } from 'hussar-base';
import numeral from 'numeral';
import moment from 'moment';
import dayjs from 'dayjs';
import { $xss } from '@/utils/xssUtils';
import message from '@/utils/message';
import echarts from 'echarts';
import '@/utils/cacheSetup';

import HTabs from 'HussarBaseUIComponent/dist/HTabs.common';
import HTable from 'HussarBaseUIComponent/dist/HTable.common';
import HTableV1 from 'HussarBaseUIComponent/dist/HTableV1.common';
import HTableColumnFilter from 'HussarBaseUIComponent/dist/HTableColumnFilter.common';
import HSignRender from 'HussarBaseUIComponent/dist/HSignRender.common';
import 'HussarBaseUIComponent/dist/theme/index.css';
Vue.use(HTabs);
Vue.use(HTable);
Vue.use(HTableV1);
Vue.use(HTableColumnFilter);
Vue.use(HSignRender);

Vue.prototype.$Crouter = router;
Vue.prototype.$myMessage = message;
Vue.prototype.$getConfigData = getConfigData;
Vue.prototype.$jump2Login = (tcode) => {
  let path = '/login';
  setTimeout(() => {
    if (router.currentRoute.path !== path) {
      if (tcode) {
        path = path + '?tcode=' + tcode;
      }
      router.push(path);
      location.reload();
    }
  }, 700);
};
Vue.prototype.$permission = permission;
Vue.prototype.$jumpToForbidden = () => {
  router.push('/Forbidden');
};
Vue.prototype.$jumpToEmpower = () => {
  router.push('/empower');
};
Vue.prototype.$jumpToLicense = () => {
  router.push('/license');
};

Vue.prototype.$accountingNumFormat = accountingNumFormat;
Vue.prototype.$numeral = numeral;
Vue.prototype.$moment = moment;
Vue.prototype.$dayjs = dayjs;
Vue.prototype.$xss = $xss;

Vue.prototype.$echarts = echarts;

Vue.use(plugins);
