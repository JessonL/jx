/**
 * 本文件最终将引入到入口文件 com\jxdinfo\hussar\hussar-formdesign-core-vue-code\template\compileTemplate.js
 * 不重启模板中需要引入 (此文件可看做是不重启环境的入口文件)
 * 注意：web不重启模板中添加时，考虑是否也要加到移动端的不重启模板中
 * 仅在可视化设计器使用的
 */
import regionSelect from '@/pages/index/api/lowcode/regionSelect';
import '@/pages/index/utils/elRolePermission';
import '@/pages/index/utils/vmImportMainApp';
import '@/utils/initAxiosConfig';
import XEUtils from 'xe-utils';
import VXETable from 'vxe-table';
import 'vxe-table/lib/index.css';
import { accountingNumFormat } from 'hussar-base';
import numeral from 'numeral';
// 8.3.2版本后废弃使用，改为dayjs
// import moment from 'moment';
import dayjs from 'dayjs';
import echarts from 'echarts';
import { InitThemeVars } from 'ThemeBase';

// 引入公共组件、方法
import './index';

// 引入图标组件
import '@/pages/index/utils/iconsImport';

// 引入公共组件包样式
import 'hussar-icon/dist/hussar-icon.css';
import 'hussar-config/dist/hussar-config.css';
import 'hussar-common/dist/hussar-common.css';
import 'BpmShowWorkflow/dist/BpmShowWorkflow.css';
import { flowchartApi } from 'BpmShowWorkflow';

flowchartApi.setPrefix(process.env.VUE_APP_HUSSAR_DEFAULT_API);
// 初始化主题cssVars
InitThemeVars();

const lowcodePlugin = {
  install(Vue, options) {
    // 省市区全局变量
    Vue.prototype.$regionSelectData = regionSelect;
    Vue.prototype.$accountingNumFormat = accountingNumFormat;
    Vue.prototype.$numeral = numeral;
    // Vue.prototype.$moment = moment;
    Vue.prototype.$dayjs = dayjs;
    Vue.prototype.$echarts = echarts;

    Vue.use(VXETable);
    // 给 vue 实例挂载全局窗口对象，属性名称随意定义，例如：$XModal
    Vue.prototype.$modal = VXETable.modal;
    Vue.prototype.$utils = XEUtils;
    Vue.prototype.$cookie = XEUtils.cookie;
  }
};

export default lowcodePlugin;

