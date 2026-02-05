import '@/utils/checkTenantType';
import '@/utils/initAxiosConfig';
import Vue from 'vue';

import dayjs from 'dayjs';
import moment from 'moment';
import { $xss } from '@/utils/xssUtils';
import 'BpmShowWorkflow/dist/BpmShowWorkflow.css';
import directives from '@/directives/directives';
import { getConfigData } from 'hussar-base';

Vue.prototype.$dayjs = dayjs;
Vue.prototype.$moment = moment;
Vue.prototype.$xss = $xss;
Vue.prototype.$getConfigData = getConfigData;
Vue.use(directives);
