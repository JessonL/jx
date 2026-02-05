// 依赖包样式
import 'hussar-icon/dist/hussar-icon.css';
import 'hussar-common/dist/hussar-common.css';
// import 'hussar-tenant/dist/hussar-tenant.css';
// import 'hussar-tenant-url/dist/hussar-tenant-url.css';
// import 'hussar-tenant-domain/dist/hussar-tenant-domain.css';
import 'hussar-config/dist/hussar-config.css';
// import 'hussar-audit/dist/hussar-audit.css';
import 'hussar-general/dist/hussar-general.css';
import 'hussar-fip-common/dist/hussar-fip-common.css';
// import 'hussar-code-plus/src/assets/css/element.css';
import 'hussar-authorization/dist/hussar-authorization.css';
// import 'hussar-operations/dist/hussar-operations.css';
import 'hussar-notice/dist/hussar-notice.css';
// import 'hussar-datasource/dist/hussar-datasource.css';
import 'bpm-manage-server/dist/bpm-manage-server.css';
// import 'hussar-plugin/dist/hussar-plugin.css';
// import 'hussar-unifiedtodo/dist/hussar-unifiedtodo.css';
// import 'hussar-unified-log/dist/hussar-unified-log.css';
import 'hussar-mobile-config/dist/hussar-mobile-config.css';
import 'hussar-theme-config/dist/hussar-theme-config.css';
// import 'hussar-schedule/dist/hussar-schedule.css';
// import 'hussar-register/dist/hussar-register.css';
// import 'bpm-bpa/dist/bpm-bpa.css';
// import 'hussar-message/dist/hussar-message.css';
import 'hussar-layout/dist/hussar-layout.css';

import 'hussar-micro-app/dist/hussar-micro-app.css';
import 'hussar-migration-common/dist/hussar-migration-common.css';
import 'BpmShowWorkflow/dist/BpmShowWorkflow.css';
import 'ThemeBase/dist/ThemeBase.css';
import 'hussar-workstation-config/dist/hussar-workstation-config.css';
// import 'hussar-application-common/dist/hussar-application-common.css';
import 'hussar-excel/dist/hussar-excel.css';
import 'hussar-i18n/dist/hussar-i18n.css';
import 'hussar-fusion-application/dist/hussar-fusion-application.css';

// 依赖包页面
import Vue from 'vue';
// import { allViews as HussarCustomFieldViews } from 'HussarCustomField';
import { allViews as HussarAuditViews } from 'hussar-audit';
import { allViews as HussarDatasourceViews } from 'hussar-datasource';
import { allViews as HussarAuthorizationViews } from 'hussar-authorization';
import { allViews as HussarApplicationViews } from 'hussar-application';
import { allViews as HussarFusionApplicationViews } from 'hussar-fusion-application';
import { allViews as HussarConfigViews } from 'hussar-config';
import { allViews as HussarGeneralViews } from 'hussar-general';
import { allViews as HussarExcelViews } from 'hussar-excel';
import { allViews as HussarTenantViews } from 'hussar-tenant';
// import { allViews as HussarTenantTypeViews } from 'hussar-tenant-url';
// import { allViews as HussarTenantTypeViews } from 'hussar-tenant-groupingmodel';
// import { allViews as HussarTenantTypeViews } from 'hussar-tenant-domain';
import { allViews as HussarOperationsViews } from 'hussar-operations';
import { allViews as HussarMobileConfigViews } from 'hussar-mobile-config';
import { allViews as BpmManageServerViews } from 'bpm-manage-server';
import { allViews as BpmBPAViews } from 'bpm-bpa';
// import {allViews as HussarCasViews} from 'hussar-cas-agent';
import { allViews as HussarPluginViews } from 'hussar-plugin';
import { allViews as HussarUnifiedtodoViews } from 'hussar-unifiedtodo';
import { allViews as HussarNoticeViews } from 'hussar-notice';
import { allViews as HussarScheduleViews } from 'hussar-schedule';
import { allViews as HussarUnifiedLogViews } from 'hussar-unified-log';
import { allViews as HussarThemeViews } from 'hussar-theme-config';
import { allViews as HussarRegisterViews } from 'hussar-register';
import { allViews as HussarMessageViews } from 'hussar-message';
// import { allViews as HussarIconViews } from 'hussar-icon';
import { allViews as HussarMigrationsViews } from 'hussar-migration';
import { allViews as HussarClientViews } from 'hussar-client';
import { allViews as HussarMobilePlatform } from 'hussar-mobile-platform';
import { allViews as HussarCodePlus } from 'hussar-code-plus';
import { allViews as HussarNocodeAppViews } from 'hussar-nocode-app';
import { flowchartApi } from 'BpmShowWorkflow';
// import { allViews as HussarWorkstationConfig } from 'hussar-workstation-config';
import { allViews as HussarWorkstationConfig } from 'hussar-workstation-config';
import { allViews as HussarI18nViews } from 'hussar-i18n';
import { allViews as HussarFipViews } from 'hussar-fip';
import { allViews as HussarFipCommonViews } from 'hussar-fip-common';
import { JApplicationManager, NAppAuthorizePage, NFormAuthorizePage, appForm, allViews as HussarAppManagementViews } from '@hussar/app-management';
import { allViews as AppTemplateManagementViews } from '@hussar/app-template-management';
// import { allViews as HussarDataSetApplicationViews } from 'hussar-data-set-application';
import { allViews as HussarTemplateViews } from 'hussar-template';
let tenantType;
if (window.tenantType === 'domain') {
  tenantType = import('hussar-tenant-domain');
} else if (window.tenantType === 'groupingmodel') {
  tenantType = import('hussar-tenant-groupingmodel');
} else {
  tenantType = import('hussar-tenant-url');
}
console.log(tenantType, 'tenantType');
let HussarTenantTypeViews = {};
tenantType.then(view => {
  HussarTenantTypeViews = view.allViews;
  Vue.prototype.$allViews = {
    // ...HussarIconViews,
    // ...HussarCustomFieldViews,
    ...HussarTemplateViews,
    ...HussarCodePlus,
    ...HussarAuditViews,
    ...HussarApplicationViews,
    ...HussarFusionApplicationViews,
    ...HussarDatasourceViews,
    ...HussarAuthorizationViews,
    ...HussarConfigViews,
    ...HussarGeneralViews,
    ...HussarExcelViews,
    ...HussarTenantViews,
    ...HussarTenantTypeViews,
    ...HussarOperationsViews,
    ...HussarMobileConfigViews,
    ...BpmManageServerViews,
    ...BpmBPAViews,
    // ...HussarCasViews,
    ...HussarPluginViews,
    ...HussarUnifiedtodoViews,
    ...HussarNoticeViews,
    ...HussarScheduleViews,
    ...HussarUnifiedLogViews,
    ...HussarThemeViews,
    ...HussarRegisterViews,
    ...HussarMessageViews,
    ...HussarMigrationsViews,
    ...HussarClientViews,
    ...HussarMobilePlatform,
    ...HussarNocodeAppViews,
    ...HussarWorkstationConfig,
    ...HussarFipViews,
    ...HussarFipCommonViews,
    ...AppTemplateManagementViews,
    'HussarNocodeApp/src/views/noCodeAppManage': JApplicationManager,
    'HussarNocodeApp/src/views/appForm': appForm,
    'HussarNocodeApp/src/views/noCodeAppAuthorize': NAppAuthorizePage,
    'HussarNocodeApp/src/views/noCodeFormAuthorize': NFormAuthorizePage,
    ...HussarAppManagementViews,
    ...HussarI18nViews
    // ...HussarDataSetApplicationViews
  };
});

flowchartApi.setPrefix(process.env.VUE_APP_HUSSAR_DEFAULT_API);
