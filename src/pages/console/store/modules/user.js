import { tokenUtil, checkToken, hussarAxiosRequestUtils, userUtils, tenantInfoUtil, tenantUtils, caching } from 'hussar-base';

import { LoginApi } from '@/api/loginApi';
import * as AuthCommon from '../../api/AuthCommon';
import { clearFilterData } from '../../utils/table-cache';
const user = {
  state: {
    // 刷新token定时器
    refreshTime: '',
    token: tokenUtil.getToken(),
    refresh_token: tokenUtil.getRefreshToken(),
    expires_in: tokenUtil.getExpiresIn(),
    refresh_expires_in: tokenUtil.getRefreshExpiresIn(),
    name: '',
    avatar: '',
    roles: [],
    tenantId: '',
    appName: '',
    deptId: '',
    deptName: '',
    deptCode: '',
    postId: '',
    postName: '',
    deptIcon: '',
    userId: '',
    employeeId: '',
    account: '',
    accountStatus: '',
    tenantType: '',
    connName: '',
    tenantName: '',
    headerTokenKey: '',
    secureAssessment: '',
    pinyinsyn: '',
    allowDisplacement: '',
    tenantEnable: '',
    securityLevel: '',
    tenantCode: '',
    orgInName: '',
    orgOutName: '',
    allowChange: true,
    isEnableLang: false,
    isAccountSwitching: false,
    audit: false,
    isOrgExpand: false,
  },

  mutations: {
    // 刷新token定时器
    SET_REFRESHTIME: (state, refreshTime) => {
      state.refreshTime = refreshTime;
    },
    SET_PART: (state, part) => {
      state.part = part;
    },
    SET_TENANT_ID: (state, tenantId) => {
      state.tenantId = tenantId;
      caching.session.set('tenantId', tenantId);
    },
    SET_TOKEN: (state, token) => {
      state.token = token;
      tokenUtil.setToken(token);
    },
    SET_REFRESH_TOKEN: (state, refresh_token) => {
      state.refresh_token = refresh_token;
      caching.session.set('refresh-token', refresh_token);
      caching.local.set('refresh-token', refresh_token);
    },
    SET_EXPIRES_IN: (state, expires_in) => {
      state.expires_in = expires_in;
      caching.session.set('expires-in', expires_in);
      caching.local.set('expires-in', expires_in);
    },
    SET_REFRESH_EXPIRES_IN: (state, refresh_expires_in) => {
      state.refresh_expires_in = refresh_expires_in;
      caching.session.set('refresh-expires-in', refresh_expires_in);
      caching.local.set('refresh-expires-in', refresh_expires_in);
    },
    SET_NAME: (state, name) => {
      state.name = name;
      caching.session.set(window.username, name);
      caching.local.set(window.username, name);
    },
    SET_USERINFO: (state, userInfo) => {
      state.userInfo = userInfo;
      caching.session.set('userInfo', userInfo);
      caching.local.set('userInfo', userInfo);
    },
    SET_AUDIT: (state, audit) => {
      state.audit = audit;
      caching.session.set('audit', audit);
      caching.local.set('audit', audit);
    },
    SET_SECURITYLEVEL: (state, securityLevel) => {
      state.securityLevel = securityLevel;
      caching.session.set('securityLevel', securityLevel);
    },
    SET_EXPIRE_IN: (state, expireIn) => {
      state.expireIn = expireIn;
      caching.session.set(window.tokenExpireIn, expireIn);
      caching.local.set(window.tokenExpireIn, expireIn);
    },
    SET_ROLES: (state, roles) => {
      state.roles = roles;
      caching.session.set(window.appRole, roles);
      caching.local.set(window.appRole, roles);
    },
    SET_THEME: (state, theme) => {
      state.theme = theme;
      caching.session.set(window.appTheme, theme);
      caching.local.set(window.appTheme, theme);
    },
    SET_PERMISSION: (state, permissions) => {
      state.permissions = permissions;
      caching.session.set(window.appPermission, permissions);
      caching.local.set(window.appPermission, permissions);
    },
    SET_GRADEADMIN: (state, gradeAdmin) => {
      state.gradeAdmin = gradeAdmin;
      caching.session.set(window.appGradeAdmin, gradeAdmin);
      caching.local.set(window.appGradeAdmin, gradeAdmin);
    },
    SET_EXTEND_GRADEADMIN: (state, extendGradeAdmin) => {
      state.extendGradeAdmin = extendGradeAdmin;
      caching.session.set(window.extendGradeAdmin, extendGradeAdmin);
      caching.local.set(window.extendGradeAdmin, extendGradeAdmin);
    },
    TAB_SWITCHOVER: (state, tabSwitchover) => {
      state.tabSwitchover = tabSwitchover;
      caching.session.set(window.appTabSwitchOver, tabSwitchover);
      caching.local.set(window.appTabSwitchOver, tabSwitchover);
    },
    SET_ID: (state, id) => {
      state.id = id;
      state.userId = id;
      caching.session.set(window.appUserId, id);
      caching.local.set(window.appUserId, id);
    },

    // 第一次登陆的用户id
    SET_FIRST_ID: (state, id) => {
      const userId = caching.local.get(window.appFirstUserId);
      if (userId) {
        return;
      }
      caching.session.set(window.appFirstUserId, id);
      caching.local.set(window.appFirstUserId, id);
    },
    SET_IS_ACCOUNT_SWITCHING: (state, isAccountSwitching) => {
      state.isAccountSwitching = isAccountSwitching;
    },
    SET_EMPLOYEEID: (state, employeeId) => {
      state.employeeId = employeeId;
      caching.session.set(window.appEmployeeId, employeeId);
      caching.local.set(window.appEmployeeId, employeeId);
    },
    SET_USER_ACCOUNT: (state, account) => {
      state.account = account;
      caching.session.set(window.appUserAccount, account);
      caching.local.set(window.appUserAccount, account);
    },
    SET_USER_ACCOUNT_STATUS: (state, accountStatus) => {
      state.accountStatus = accountStatus;
      caching.session.set(window.appUserAccountStatus, accountStatus);
      caching.local.set(window.appUserAccountStatus, accountStatus);
    },
    SET_DEPTID: (state, deptId) => {
      state.deptId = deptId;
      caching.session.set(window.appDeptId, deptId);
      caching.local.set(window.appDeptId, deptId);
    },
    SET_DEPT_ICON: (state, deptIcon) => {
      state.deptIcon = deptIcon;
      caching.session.set(window.appDeptIcon, deptIcon);
      caching.local.set(window.appDeptIcon, deptIcon);
    },
    SET_DEPTNAME: (state, deptName) => {
      state.deptName = deptName;
      caching.session.set(window.appDeptName, deptName);
      caching.local.set(window.appDeptName, deptName);
    },
    SET_DEPTCODE: (state, deptCode) => {
      state.deptCode = deptCode;
      caching.session.set('deptCode', deptCode);
      caching.local.set('deptCode', deptCode);
    },
    SET_POSTID: (state, postId) => {
      state.postId = postId;
      caching.session.set(window.appPostId, postId);
      caching.local.set(window.appPostId, postId);
    },
    SET_POSTNAME: (state, postName) => {
      state.postId = postName;
      caching.session.set(window.appPostName, postName);
      caching.local.set(window.appPostName, postName);
    },
    SET_CONNNAME: (state, connName) => {
      state.connName = connName;
      caching.session.set('connName', connName);
    },
    SET_TENANT_NAME: (state, tenantName) => {
      state.tenantName = tenantName;
      caching.session.set('tenantName', tenantName);
    },
    SET_TENANT_CODE: (state, tenantCode) => {
      state.tenantCode = tenantCode;
      caching.session.set('tenantCode', tenantCode);
    },
    STAND_ALONE: (state, standAlone) => {
      state.standAlone = standAlone;
      caching.session.set(window.appStandAlone, standAlone);
      caching.local.set(window.appStandAlone, standAlone);
    },
    SET_ADMIN_TYPE: (state, adminType) => {
      state.adminType = adminType;
      caching.session.set(window.appAdminType, adminType);
      caching.local.set(window.appAdminType, adminType);
    },
    SET_OPEN_TYPE: (state, openType) => {
      state.openType = openType;
      caching.session.set(window.appOpenType, openType);
      caching.local.set(window.appOpenType, openType);
    },
    SET_MULTIPLE: (state, isMultiple) => {
      state.isMultiple = isMultiple;
      caching.session.set(window.appMultiple, isMultiple);
      caching.local.set(window.appMultiple, isMultiple);
    },
    SET_ALL_ASSIST_ORGAN_NAME: (state, allAssistOrganName) => {
      state.allAssistOrganName = allAssistOrganName;
      caching.session.set(window.appMultiple, allAssistOrganName);
      caching.local.set(window.appMultiple, allAssistOrganName);
    },
    SET_ALL_ORGANS: (state, allOrgans) => {
      state.allOrgans = allOrgans;
      caching.session.set(window.appMultiple, allOrgans);
      caching.local.set(window.appMultiple, allOrgans);
    },
    SET_APP_NAME: (state, appName) => {
      state.appName = appName;
      caching.session.set('appName', appName);
      caching.local.set('appName', appName);
    },
    SET_SECURE_ASSESSMNT: (state, secureAssessment) => {
      state.secureAssessment = secureAssessment;
      caching.session.set('secureAssessment', secureAssessment);
      caching.local.set('secureAssessment', secureAssessment);
    },
    SET_HEADER_TOKEN_KEY: (state, headerTokenKey) => {
      state.headerTokenKey = headerTokenKey;
      caching.session.set('headerTokenKey', headerTokenKey);
      caching.local.set('headerTokenKey', headerTokenKey);
      !caching.session.get('secureAssessment') && caching.cookies.setItem('headerTokenKey', headerTokenKey);
    },
    SET_PINYIN_SYN: (state, pinyinsyn) => {
      state.pinyinsyn = pinyinsyn;
      caching.session.set('pinyinsyn', pinyinsyn);
      caching.local.set('pinyinsyn', pinyinsyn);
    },
    SET_ALLOW_DISPLACEMENT: (state, allowDisplacement) => {
      state.allowDisplacement = allowDisplacement;
      caching.session.set('allowDisplacement', allowDisplacement);
      caching.local.set('allowDisplacement', allowDisplacement);
    },
    SET_IS_CHANGE_PWD: (state, allowChange) => {
      state.allowChange = allowChange;
      caching.session.set('allowChange', allowChange);
      caching.local.set('allowChange', allowChange);
    },
    /* <%-- frontPriKey --%> */
    SET_HUSSAR_FP: (state, hussarFP) => {
      state.hussarFP = hussarFP;
      caching.local.set(window.hussarFP, hussarFP);
    },
    /* <%-- backendPubKey --%> */
    SET_HUSSAR_BP: (state, hussarBP) => {
      state.hussarBP = hussarBP;
      caching.local.set(window.hussarBP, hussarBP);
    },
    SET_HEADER_ENCRYPT: (state, headerEncrypt) => {
      state.headerEncrypt = headerEncrypt;
      caching.local.set(window.headerEncrypt, headerEncrypt);
    },
    SET_ENABLED_ENCRYPT_SIGN: (state, enabledEncryptSign) => {
      state.enabledEncryptSign = enabledEncryptSign;
      caching.local.set(window.enabledEncryptSign, enabledEncryptSign);
    },
    SET_ENABLE_ENCRYPT_CBC_MODE: (state, enableEncryptCbcMode) => {
      state.enableEncryptCbcMode = enableEncryptCbcMode;
      caching.local.set(window.enableEncryptCbcMode, enableEncryptCbcMode);
    },
    SET_ENABLE_ENCRYPT: (state, enableEncrypt) => {
      state.enableEncrypt = enableEncrypt;
      caching.local.set(window.enableEncrypt, enableEncrypt);
    },
    SET_ENABLE_ENCRYPT_GET: (state, enableEncryptGet) => {
      state.enableEncryptGet = enableEncryptGet;
      caching.local.set(window.enableEncryptGet, enableEncryptGet);
    },
    SET_ENABLE_ENCRYPT_POST: (state, enableEncryptPost) => {
      state.enableEncryptPost = enableEncryptPost;
      caching.local.set(window.enableEncryptPost, enableEncryptPost);
    },
    SET_ENABLE_PW_ENCRYPTION: (state, enablePwEncryption) => {
      state.enablePwEncryption = enablePwEncryption;
      caching.local.set(window.enablePwEncryption, enablePwEncryption);
    },
    SET_ENABLE_LANG: (state, isEnableLang) => {
      state.isEnableLang = isEnableLang;
      caching.local.set('isEnableLang', isEnableLang);
    },
    /* <%-- pwEncryptionType --%> */
    SET_HUSSAR_ET: (state, hussarET) => {
      state.hussarET = hussarET;
      caching.local.set(window.hussarET, hussarET);
    },
    /* <%-- pwEncryptionKey --%> */
    SET_HUSSAR_EK: (state, hussarEK) => {
      state.hussarEK = hussarEK;
      caching.local.set(window.hussarEK, hussarEK);
    },
    RESET_USER_STATE: (state) => {
      Object.assign(state, getDefaultState());
    },
    SET_ENV: (state, environment) => {
      state.environment = environment;
      caching.session.set(window.hussarEnv, environment);
      caching.local.set(window.hussarEnv, environment);
    },
    SET_TENANTENABLE: (state, tenantEnable) => {
      state.tenantEnable = tenantEnable;
    },
    SET_ORG_IN_NAME: (state, orgInName) => {
      state.orgInName = orgInName;
      caching.local.set('orgInName', orgInName);
    },
    SET_ORG_OUT_NAME: (state, orgOutName) => {
      state.orgOutName = orgOutName;
      caching.local.set('orgOutName', orgOutName);
    },
    SET_IS_ORG_EXPAND: (state, isOrgExpand) => {
      state.isOrgExpand = isOrgExpand;
      caching.session.set('isOrgExpand', isOrgExpand);
      caching.local.set('isOrgExpand', isOrgExpand);
    },
  },
  actions: {
    // 登录
    Login({ commit }, { userInfo, headers }) {
      // 清空应用管理页面状态
      caching.session.set('NAppAppManage', {});
      return new Promise((resolve, reject) => {
        // 调用登录接口
        hussarAxiosRequestUtils.logInAction(LoginApi.login, userInfo, null, headers).then(response => {
          if (window.tenantType === 'url' || window.tenantType === 'groupingmodel') {
            const tcodeInUrl = tenantUtils.getTCodeFromURL();
            if (tcodeInUrl) {
              tenantUtils.setTCode(tcodeInUrl);
            }
          } else if (window.tenantType === 'domain' && window.nodeEnv === 'development') {
            // domain与HTTP cookies的属性的关键字重名，所以存cookies改为tdomain
            caching.cookies.set('tdomain', location.hostname);
          }
          commit('SET_TOKEN', response.data['access-token']);
          // 天斧开发环境会用到
          tokenUtil.setCookieToken(response.data['access-token']);
          tokenUtil.setMobileComMod(window.mobileComMod);
          commit('SET_REFRESH_TOKEN', response.data['refresh-token']);
          // commit('SET_TENANT_ID', response.user_info.tenantId);
          commit('SET_EXPIRES_IN', response.data['expires-in']);
          commit('SET_REFRESH_EXPIRES_IN', response.data['refresh-expires-in']);
          caching.session.set('qiyuesuoHidden', window.qiyuesuoHidden);
          caching.local.set('qiyuesuoHidden', window.qiyuesuoHidden);
          // 同步window上的值存到缓存
          caching.local.set('appModeType', window.appModeType);
          caching.local.set('singleDevUser', window.singleDevUser);
          // 登录时清空列表缓存数据
          clearFilterData();
          resolve(response);
        }).catch(error => {
          console.error(error);
          reject(error);
        });
      });
    },
    LoginUserInfo({ commit }, userInfo = {}) {
      return new Promise((resolve, reject) => {
        // 调用登录接口
        hussarAxiosRequestUtils.getAction(LoginApi.getInformation, userInfo, { openEncrypt: true }).then(response => {
          // // 设置当前登录用户名
          // commit('SET_TOKEN', response.data.accessToken);
          // 设置第一次登录的用户id
          commit('SET_FIRST_ID', response.data.userId);
          // 设置当前登录用户名
          commit('SET_SECURITYLEVEL', response.data.securityLevel);
          commit('SET_NAME', response.data.userName);
          commit('SET_USERINFO', response.data);
          // 设置人员id
          commit('SET_EMPLOYEEID', response.data.employeeId);
          commit('SET_USER_ACCOUNT', response.data.account);
          commit('SET_USER_ACCOUNT_STATUS', response.data.accountStatus);
          // 设置权限列表
          commit('SET_PERMISSION', response.data.extendUserMap.permissions);
          commit('SET_ROLES', response.data.rolesList);
          commit('SET_GRADEADMIN', response.data.gradeadmin);
          // 判断是否是分级管理员
          commit('SET_EXTEND_GRADEADMIN', response.data.extendUserMap.gradeAdmin);
          // commit('SET_ADMIN_TYPE', data.adminType);
          // 设置用户id
          commit('SET_ID', response.data.userId);
          // 设置部门id
          commit('SET_DEPTID', response.data.deptId);
          // 设置部门名称
          commit('SET_DEPTNAME', response.data.deptName);
          // 设置部门编码
          commit('SET_DEPTCODE', response.data.deptCode);
          // 设置岗位id
          commit('SET_POSTID', response.data.extendUserMap.postId);
          // 设置岗位名称
          commit('SET_POSTNAME', response.data.extendUserMap.postName);
          // 设置部门图标
          commit('SET_DEPT_ICON', response.data.deptIcon);
          commit('SET_THEME', response.data.extendUserMap.theme);
          commit('SET_ALL_ASSIST_ORGAN_NAME', response.data.allAssistOrganName);
          commit('SET_ALL_ORGANS', response.data.allOrgans);
          // 数据源名称
          commit('SET_CONNNAME', response.data.connName);
          commit('SET_SECURITYLEVEL', response.data.securityLevel);
          // 设置租户信息
          if (window.tenantType) {
            hussarAxiosRequestUtils.getAction('/hussarBase/general/getTenantConfig').then((res) => {
              if (res.code === 10000) {
                if (res.data.type === 'groupingmodel') {
                  commit('SET_TENANT_CODE', response.data.tenantCode);
                }
              }
            });
            commit('SET_TENANT_NAME', response.data.tenantName);
            commit('SET_TENANT_ID', response.data.tenantId);
            tenantUtils.setTCode(response.data.tenantCode);
            // tenantInfoUtil.initTenantInfo();
          }
          if (response.data.extendUserMap.tcode) {
            !caching.session.get('secureAssessment') && caching.cookies.setItem('tcode', response.data.extendUserMap.tcode);
          }
          userUtils.initUserInfo();
          tokenUtil.setLoginState();
          resolve(response);
        }).catch(error => {
          reject(error);
        });
      });
    },
    // 登出
    LogOut({
      commit,
      state
    }) {
      return new Promise((resolve, reject) => {
        // 登出操作，调用登出接口
        hussarAxiosRequestUtils.postAction(LoginApi.logout, {}).then(res => {
          // 清空缓存
          commit('SET_REFRESH_TOKEN', '');
          commit('SET_EXPIRES_IN', '');
          commit('SET_REFRESH_EXPIRES_IN', '');
          const tenantKey = window.tenantType === 'url' || window.tenantType === 'groupingmodel' ? 'tcode' : 'tdomain';
          !caching.session.get('secureAssessment') && caching.cookies.remove(tenantKey);
          // window.nodeEnv === 'development' && caching.cookies.remove(tenantKey);
          let newUrl = '';
          if (tenantUtils.getTCodeFromLocalCache()) {
            const hash = '#/login';
            newUrl = location.origin + location.pathname + hash + '?tcode=' + tenantUtils.getTCodeFromLocalCache();
            // newUrl = location.origin + location.pathname + hash;
          }
          // cas模式下会传递logoutUrl参数，存在此参数时进行页面跳转
          /* let logoutUrl = res.logoutUrl;
                    if (logoutUrl !== undefined && logoutUrl !== null && logoutUrl !== '') {
                        window.location.href = logoutUrl;
                    }*/
          tokenUtil.removeCache();
          resolve(newUrl);
          // 清空应用管理页面状态
          caching.session.set('NAppAppManage', {});
        }).catch(error => {
          reject(error);
        });
      });
    },
    /**
     * 获取公共属性加解密
     * @param commit
     * @returns {}
     * boolean enableEncrypt 是否开启加密
     * boolean openEncrypt 是否开启请求加密
     * boolean enabledEncryptSign 是否开启签名
     * String headerEncrypt 请求中header中添加此header中的值 才进行加解密
     * String frontPriKey 前台私钥
     * String backendPubKey 后台公钥
     */
    getBaseDataEncryption({ commit }) {
      return new Promise((resolve, reject) => {
        hussarAxiosRequestUtils.getAction(LoginApi.getInitEncryptInfo, {}, { openEncrypt: false }).then(response => {
          if (response.code === 10000) {
            // 获取数据
            const data = response.data;
            // 是否分保
            if (data.protection_status === '3') {
              window.isFenBao = 'yes';
            } else if (data.protection_status === '1') {
              window.isFenBao = 'no';
            }
            hussarAxiosRequestUtils.getAction('/hussarBase/general/getTenantConfig').then((res) => {
              if (res.code === 10000) {
                if (res.data.type === 'groupingmodel') {
                  commit('SET_TENANTENABLE', data.tenantEnabled);
                }
              }
            });
            commit('SET_AUDIT', data.audit);
            commit('SET_IS_ORG_EXPAND', data.is_organ_expend === '0');
            // 是否显示切换账号
            commit('SET_IS_ACCOUNT_SWITCHING', data.switchUserEnable);
            // 加解密相关
            if (data.enableEncrypt) {
              commit('SET_HUSSAR_FP', data.hussarFP);
              commit('SET_HUSSAR_BP', data.hussarBP);
              commit('SET_HEADER_ENCRYPT', data.headerEncrypt);
              commit('SET_ENABLED_ENCRYPT_SIGN', data.enabledEncryptSign);
              commit('SET_ENABLE_ENCRYPT_CBC_MODE', data.enableEncryptCbcMode);
              commit('SET_ENABLE_ENCRYPT_GET', data.getEnable);
              commit('SET_ENABLE_ENCRYPT_POST', data.postEnable);
            }
            commit('SET_ENABLE_ENCRYPT', data.enableEncrypt);
            // 密码加密相关
            if (data.enablePwEncryption) {
              commit('SET_HUSSAR_ET', data.hussarET);
              commit('SET_HUSSAR_EK', data.hussarEK);
            }
            caching.local.set('tenantType', data.tenantType);
            // 上传文件大小,单位为B
            caching.local.set('maxFileSize', data.maxFileSize);
            commit('SET_ENABLE_PW_ENCRYPTION', data.enablePwEncryption);
            commit('SET_ENABLE_LANG', data.isEnableLang);
            // tab页切换
            commit('TAB_SWITCHOVER', data.tabSwitchover);
            // HussarOperations/src/views/service/cache/performance.vue中使用
            commit('STAND_ALONE', data.standAlone);
            // HussarSchedule/src/views/schedule/scheduleManagement.vue中使用
            commit('SET_APP_NAME', data.appName);
            // 等保测试
            commit('SET_SECURE_ASSESSMNT', data.secureAssessment);
            commit('SET_HEADER_TOKEN_KEY', data.headerTokenKey);
            commit('SET_PINYIN_SYN', data.pinyinsyn);
            // 是否开启登录踢人逻辑
            commit('SET_ALLOW_DISPLACEMENT', data.allowDisplacement);
            commit('SET_ENV', data.environment);
            // 是否展示表单建表单
            caching.local.set('isShowFormToForm', data.isShowFormToForm || false);
            // 组织机构内部/外部组织名称
            commit('SET_ORG_IN_NAME', data.orgInName);
            commit('SET_ORG_OUT_NAME', data.orgOutName);
            // 是否展示表单建表单
            caching.local.set('isShowFormToForm', data.isShowFormToForm || false);
          }
          resolve(response);
        }).catch(error => {
          reject(error);
        });
      });
    },
    changeAllowPwd({ commit }, allowChange) {
      commit('SET_IS_CHANGE_PWD', allowChange);
    },
    // 切换租户
    ChangeTenant({ commit }, param) {
      return new Promise((resolve, reject) => {
        // 调用切换租户接口
        hussarAxiosRequestUtils.postAction(LoginApi.changeTenant, param).then(response => {
          if (response.code === 10000) {
            // 用户登录成功
            // 获取数据
            const data = response.data;
            // 保存token
            checkToken.saveToken(data.accessToken);
            // 设置token
            commit('SET_TOKEN', data.accessToken);
            // 设置当前登录用户名
            commit('SET_NAME', data.userName);
            // 设置权限列表
            commit('SET_PERMISSION', data.permissions);
            commit('SET_ROLES', data.roles);
            commit('SET_GRADEADMIN', data.gradeAdmin);
            commit('SET_ADMIN_TYPE', data.adminType);
            // 设置用户id
            commit('SET_ID', data.userId);
            // 设置部门id
            // commit('SET_DEPTID', data.deptId);
            // 设置部门名称
            commit('SET_DEPTNAME', data.deptName);
            commit('SET_THEME', data.theme);
            // 设置租户信息
            commit('SET_TENANT_CODE', data.tenantCode);
            commit('SET_TENANT_NAME', data.tenantName);
            commit('SET_SHOW_TENANT', data.showTenant);
            commit('SET_BPM_TENANT_ID', data.bpmTenantId);
            commit('SET_BPM_TENANT_CIPHER', data.bpmTenantCipher);
            // 设置打开方式
            commit('SET_OPEN_TYPE', data.openType);
            // 是否允许打开多个页面
            commit('SET_MULTIPLE', data.isMultiple);
          }
          resolve(response);
        }).catch(error => {
          reject(error);
        });
      });
    }
  }
};
export default user;

function getDefaultState() {
  return {
    refreshTime: '',
    token: tokenUtil.getToken(),
    refresh_token: tokenUtil.getRefreshToken(),
    expires_in: tokenUtil.getExpiresIn(),
    refresh_expires_in: tokenUtil.getRefreshExpiresIn(),
    name: '',
    avatar: '',
    roles: [],
    tenantId: '',
    appName: '',
    deptId: '',
    deptName: '',
    deptIcon: '',
    userId: '',
    employeeId: '',
    account: '',
    accountStatus: '',
    tenantType: '',
    connName: '',
    tenantName: ''
  };
}
