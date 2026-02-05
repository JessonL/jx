/**
 * 主应用需要引入的子包，子应用有些不需要引
 */
// 依赖包样式
import 'hussar-icon/dist/hussar-icon.css';
import 'hussar-config/dist/hussar-config.css';
import 'hussar-notice/dist/hussar-notice.css';
import 'hussar-common/dist/hussar-common.css';
import 'hussar-layout/dist/hussar-layout.css';
import 'hussar-app-view/dist/hussar-app-view.css';
// import 'hussar-unifiedtodo/dist/hussar-unifiedtodo.css';
import 'hussar-theme-config/dist/hussar-theme-config.css';
// import 'BpmShowWorkflow/dist/BpmShowWorkflow.css';
// import 'hussar-personal-matters/dist/hussar-personal-matters.css';
import 'hussar-workstation-config/dist/hussar-workstation-config.css';
import 'hussar-gradeadmin/dist/hussar-gradeadmin.css';
import 'hussar-i18n/dist/hussar-i18n.css';

// 依赖包页面
import Vue from 'vue';

import { allViews as HussarPersonalMattersViews } from 'hussar-personal-matters';
import { allViews as HussarUnifiedtodoViews } from 'hussar-unifiedtodo';
import { allViews as HussarNoticeViews } from 'hussar-notice';
// import { allViews as HussarConfigViews } from 'hussar-config';
import { allViews as HussarConfigViews } from 'hussar-config/dist/hussar-config-allViews.common';
import { allViews as HussarMobilePlatform } from 'hussar-mobile-platform';
// import { allViews as HussarWorkstationConfig } from 'hussar-workstation-config';
import { allViews as HussarWorkstationConfig } from 'hussar-workstation-config/dist/hussar-workstation-config-allViews.common';
import { allViews as HussarGradeadminViews } from 'hussar-gradeadmin';

Vue.prototype.$allViews = {
  ...HussarPersonalMattersViews,
  ...HussarUnifiedtodoViews,
  ...HussarNoticeViews,
  ...HussarConfigViews,
  ...HussarNoticeViews,
  ...HussarMobilePlatform,
  ...HussarWorkstationConfig,
  ...HussarGradeadminViews
};
