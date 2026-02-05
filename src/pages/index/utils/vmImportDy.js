import Vue from 'vue';
import store from '@/pages/index/store';
import 'hussar-prototype-format-utils';
// import '@/utils/initAxiosConfig';
import { accountingNumFormat } from 'hussar-base';
import numeral from 'numeral';
import moment from 'moment';
import message from '@/utils/message';
import dayjs from 'dayjs';
import XEUtils from 'xe-utils';

import echarts from 'echarts';
import plugins from '@/pages/index/plugins';

import regionSelect from '@/pages/index/api/lowcode/regionSelect';
import '@/utils/cacheSetup';
import { HussarBaseUIStore } from 'HussarBaseUIComponent';
import { EchartsBaseUIStore } from 'EchartsBaseUIComponent';
import * as signAPIS from '@/pages/index/api/nocode/sign.api.js';
import * as regionAPIS from '@/pages/index/api/lowcode/regionSelect.js';
import * as ViewsAPIS from '@/pages/index/api/lowcode/Views.js';
import * as userOrgAPIS from '@/pages/index/api/nocode/userOrOrg.api.js';
import * as personDeptAPIS from '@/pages/index/api/lowcode/personDeptSelect.js';
import * as sceneAPIS from '@/pages/index/api/lowcode/customConfig.js';
import * as UploadFileAPIS from '@/pages/index/api/lowcode/UploadFile.js';
import * as dictAPIS from '@/pages/index/api/common_model/dict.js';
import BpmShowWorkflow, { flowchartApi } from 'BpmShowWorkflow';

import VXETable from 'vxe-table';
import 'vxe-table/lib/index.css';

import Echarts5 from '@/utils/echartsUi';
import './dyIconsImport';
flowchartApi.setPrefix(process.env.VUE_APP_HUSSAR_DEFAULT_API);
// 挂载动人的导入函数
Vue.use(VXETable); // global css
// 给 vue 实例挂载全局窗口对象，属性名称随意定义，例如：$XModal
Vue.prototype.$modal = VXETable.modal;
Vue.prototype.$Echarts5 = Echarts5;
/**
 * 挂载Vue实例全局属性
 */
Vue.prototype.$myMessage = message;

// 当前 webpack 编译入口元信息
Vue.prototype.$compilationMetadata = {
  strategy: false
};

Vue.prototype.$accountingNumFormat = accountingNumFormat;
Vue.prototype.$numeral = numeral;
Vue.prototype.$moment = moment;
// Vue.prototype.$moment = dayjs;
Vue.prototype.$dayjs = dayjs;
Vue.prototype.$utils = XEUtils;
Vue.prototype.$cookie = XEUtils.cookie;

Vue.prototype.$echarts = echarts;

// 省市区全局变量
Vue.prototype.$regionSelectData = regionSelect;

Vue.use(plugins);

HussarBaseUIStore.state.APIS = { ...signAPIS, ...regionAPIS, ...userOrgAPIS, ...dictAPIS };
HussarBaseUIStore.state.personDeptAPIS = personDeptAPIS;
HussarBaseUIStore.modules.scene.state.APIS = sceneAPIS;
HussarBaseUIStore.modules.upload.state.APIS = UploadFileAPIS;
HussarBaseUIStore.modules.views.state.APIS = ViewsAPIS;
EchartsBaseUIStore.state.APIS = { ...regionAPIS, ...userOrgAPIS };

// const store  =
console.log(store);
store.registerModule('HussarBaseUIStore', HussarBaseUIStore);
store.registerModule('EchartsBaseUIStore', EchartsBaseUIStore);
flowchartApi.setPrefix(process.env.VUE_APP_HUSSAR_DEFAULT_API);
// import('@/utils/echartsUi');
