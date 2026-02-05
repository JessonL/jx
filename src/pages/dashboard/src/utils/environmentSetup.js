import pkg from '../../package.json';

window.env = process.env;
window.hussar_pkg = pkg;
window.nodeENV = process.env.NODE_ENV;
window.appVfgUrl = process.env.VUE_APP_VFG_URL;
window.tokenExpireIn = process.env.VUE_APP_TOKEN_EXPIRE_IN;
window.appUserAccount = process.env.VUE_APP_USEACCOUNT;
window.appUserAccountStatus = process.env.VUE_APP_USEACCOUNTSTATUS;

window.appHussarBackPath = process.env.VUE_APP_HUSSAR_BACK_PATH;

window.enableEncrypt = process.env.VUE_APP_ENABLE_ENCRYPT;
window.enabledEncryptSign = process.env.VUE_APP_ENABLED_ENCRYPT_SIGN;
window.enableEncryptCbcMode = process.env.VUE_APP_ENABLE_ENCRYPT_CBC_MODE;
window.headerEncrypt = process.env.VUE_APP_HEADER_ENCRYPT;
window.hussarFP = process.env.VUE_APP_FRONT_PRI_KEY;
window.hussarBP = process.env.VUE_APP_BACKEND_PUB_KEY;
window.enablePwEncryption = process.env.VUE_APP_ENABLE_PW_ENCRYPTION;
window.hussarET = process.env.VUE_APP_PW_ENCRYPTION_TYPE;
window.hussarEK = process.env.VUE_APP_PW_ENCRYPTION_KEY;

window.appPageType = process.env.VUE_APP_PAGE_TYPE;
window.cachingNamespace = process.env.VUE_APP_CACHING_NAMESPACE;

// 统一认证
window.defaultUnifyAuthType = process.env.VUE_APP_DEFAULT_UNIFY_AUTH_TYPE;

window.username = process.env.VUE_APP_USERNAME;
window.appRole = process.env.VUE_APP_ROLE;
window.appPermission = process.env.VUE_APP_PERMISSION;
window.appTabSwitchOver = process.env.VUE_APP_TABSWITCHOVER;
window.appUserId = process.env.VUE_APP_USERID;
window.appEmployeeId = process.env.VUE_APP_EMPLOYEEID;
window.appDeptId = process.env.VUE_APP_DEPTID;
window.appDeptName = process.env.VUE_APP_DEPTNAME;
window.appPostId = process.env.VUE_APP_POSTID;
window.appPostName = process.env.VUE_APP_POSTNAME;

window.loginmethod = process.env.VUE_APP_LOGINMETHOD;
