import pkg from '../../package.json';
import { getCacheData, getTokenName } from '@hussar/plugin-config-brand';
import Vue from 'vue';
getCacheData().then((data) => {
  window.tokenName = data?.tokenName || window.tokenName;
});
window.hussar_pkg = pkg;
window.env = process.env;
window.baseUrl = process.env.VUE_APP_HUSSAR_DEFAULT_API;
window.appVfgUrl = process.env.VUE_APP_VFG_URL;
window.tokenName = getTokenName() || process.env.VUE_APP_TOKEN_NAME;
window.tokenExpireIn = process.env.VUE_APP_TOKEN_EXPIRE_IN;
window.username = process.env.VUE_APP_USERNAME;
window.appRole = process.env.VUE_APP_ROLE;
window.appTheme = process.env.VUE_APP_THEME;
window.appPermission = process.env.VUE_APP_PERMISSION;
window.appGradeAdmin = process.env.VUE_APP_GRADEADMIN;
window.extendGradeAdmin = process.env.VUE_APP_EXTENDGRADEADMIN;
window.appTabSwitchOver = process.env.VUE_APP_TABSWITCHOVER;
window.appUserId = process.env.VUE_APP_USERID;
window.appEmployeeId = process.env.VUE_APP_EMPLOYEEID;
window.appUserAccount = process.env.VUE_APP_USEACCOUNT;
window.appUserAccountStatus = process.env.VUE_APP_USEACCOUNTSTATUS;
window.appFirstUserId = process.env.VUE_APP_FIRST_USERID;
window.appDeptId = process.env.VUE_APP_DEPTID;
window.appDeptName = process.env.VUE_APP_DEPTNAME;
window.appPostId = process.env.VUE_APP_POSTID;
window.appPostName = process.env.VUE_APP_POSTNAME;
window.appDeptIcon = process.env.VUE_APP_DEPT_ICON;
window.appShowTenant = process.env.VUE_APP_SHOW_TENANT;
window.appStandAlone = process.env.VUE_APP_STAND_ALONE;
window.userSecurityLevel = process.env.VUE_APP_SECURITY_LEVEL;
window.appAdminType = process.env.VUE_APP_ADMIN_TYPE;
window.appOpenType = process.env.VUE_APP_OPEN_TYPE;
window.appMultiple = process.env.VUE_APP_MULTIPLE;
window.appHussarBackPath = process.env.VUE_APP_HUSSAR_BACK_PATH;
window.loginmethod = process.env.VUE_APP_LOGINMETHOD;

window.enableEncrypt = process.env.VUE_APP_ENABLE_ENCRYPT;
window.enableEncryptGet = process.env.VUE_APP_ENABLE_ENCRYPT_GET;
window.enableEncryptPost = process.env.VUE_APP_ENABLE_ENCRYPT_POST;
window.enabledEncryptSign = process.env.VUE_APP_ENABLED_ENCRYPT_SIGN;
window.enableEncryptCbcMode = process.env.VUE_APP_ENABLE_ENCRYPT_CBC_MODE;
window.headerEncrypt = process.env.VUE_APP_HEADER_ENCRYPT;
window.hussarFP = process.env.VUE_APP_FRONT_PRI_KEY;
window.hussarBP = process.env.VUE_APP_BACKEND_PUB_KEY;
window.enablePwEncryption = process.env.VUE_APP_ENABLE_PW_ENCRYPTION;
window.hussarET = process.env.VUE_APP_PW_ENCRYPTION_TYPE;
window.hussarEK = process.env.VUE_APP_PW_ENCRYPTION_KEY;

window.vueAppFileType = process.env.VUE_APP_FILE_TYPE;
window.appPageType = process.env.VUE_APP_PAGE_TYPE;
window.cachingNamespace = process.env.VUE_APP_CACHING_NAMESPACE;
// 数据迁移白名单
// window.migrationWhiteList = ['dict', 'funcResMenu', 'role'];

window.defaultUnifyAuthType = process.env.VUE_APP_DEFAULT_UNIFY_AUTH_TYPE;
window.clientModel = process.env.VUE_APP_CLIENT_MODEL;

window.mobileComMod = process.env.VUE_APP_MOBILE_COM_MOD;
window.appType = process.env.VUE_APP_APP_TYPE;

window.appModeType = process.env.VUE_APP_MODE_APP;
window.singleDevUser = process.env.VUE_APP_SINGLE_DEV_USER;

// 清除缓存白名单
window.clearUserInfoWhiteList = ['HussarBanner', 'cacheTokenName'];
// 自定义清除缓存的key值
// window.clearUserInfoList =  [
//   'refreshToken',
//   'expiresIn',
//   'HussarToken'
// ]
window.tenantType = process.env.VUE_APP_TENANT_TYPE;
window.nodeEnv = process.env.NODE_ENV;
window.tagsOpenType = process.env.VUE_APP_TAGSOPEN_TYPE || 'last';
window.vueBaseHussarViewBaseUrl = process.env.VUE_APP_HUSSAR_VIEW_BASE_URL;
window.vueFrontViewBaseUrl = process.env.VUE_APP_FRONT_VIEW_BASE_URL;
window.assetsPrefix = process.env.VUE_APP_ASSETS_PREFIX;

window.EventBus = new Vue();
window.unlimitedMenuOpen = process.env.VUE_APP_UNLIMIT_MENU_OPEN || 'no';
window.qiyuesuoHidden = process.env.VUE_APP_QIYUESUO === 'no' || false;
window.issupportfirfox51 = process.env.VUE_APP_SUPPORT_FIREFOX51 && process.env.VUE_APP_SUPPORT_FIREFOX51 === 'yes';

