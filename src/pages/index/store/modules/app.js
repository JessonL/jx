import Vue from 'vue';
import { caching, hussarAxiosRequestUtils } from 'hussar-base';
import { MEMBER_TYPE } from '@hussar/app-core-share';
import { APP_STATUS } from '@/utils/Constants';
import { LayoutApi } from '@/pages/index/api/app/layoutApi';
import { setWatermark } from '@/pages/index/utils/waterMark';

const SIDEBAR_OPEN = 0; // 侧边栏展开
const SIDEBAR_CLOSE = 1; // 侧边栏折叠

const SET_APP_ID = 'SET_APP_ID';
const SET_APP_APPINFO = 'SET_APP_APPINFO';
const SET_APP_FRAME = 'SET_APP_FRAME';
const RESET_APP = 'RESET_APP';

// const opened = JSON.parse(process.env.VUE_APP_SIDEBAR_OPENED) ? !+caching.session.get('indexSidebarStatus') : false;
const app = {
  state: {
    // 站内信未读条数
    messageUnread: 0,
    // 中英文
    internationalization: caching.session.get('internationalization') || 'zh',
    locale: caching.local.get('langActive') || 'zh-CN',
    sidebar: {
      // +caching.session.get('indexSidebarStatus') 把字符串转换为数字
      // !+caching.session.get('indexSidebarStatus')  逻辑非运算，当数字为 0 或者 NaN 时返回 true
      opened: false,
      withoutAnimation: false
    },
    device: 'desktop',
    loading: false,
    error: false,
    unlimitedMenuCollapse: true,
    appId: '', // 应用id
    appInfo: {}, // 应用相关信息
    hasFrame: true, // 应用页面是否显示厂字形框架
  },
  mutations: {
    SET_MESSAGE_UNREAD: (state, unread) => {
      state.messageUnread = unread;
    },
    SET_LOCALE: (state, locale) => {
      if (locale) {
        // initI18n_public(locale);
      }
      state.locale = locale || 'zh-CN';
    },
    SET_LOADING: (state, loading) => {
      state.loading = loading;
    },
    SET_ERROR: (state, error) => {
      state.error = error;
    },
    // 中英文
    SET_LANGUAGE: (state, language) => {
      state.internationalization = language;
      caching.session.set('internationalization', language);
    },
    SET_MENU_COLLAPSE: (state, collapse) => {
      state.sidebar.opened = !+collapse;
    },
    TOGGLE_SIDEBAR: state => {
      if (state.sidebar.opened) {
        caching.session.set('indexSidebarStatus', SIDEBAR_CLOSE);
      } else {
        caching.session.set('indexSidebarStatus', SIDEBAR_OPEN);
      }
      state.sidebar.opened = !state.sidebar.opened;
      state.sidebar.withoutAnimation = false;
    },
    CLOSE_SIDEBAR: (state, withoutAnimation) => {
      caching.session.set('indexSidebarStatus', SIDEBAR_CLOSE);
      state.sidebar.opened = false;
      state.sidebar.withoutAnimation = withoutAnimation;
    },
    TOGGLE_DEVICE: (state, device) => {
      state.device = device;
    },
    SET_COLLAPSE: (state, unlimitedMenuCollapse) => {
      state.unlimitedMenuCollapse = unlimitedMenuCollapse;
    },
    [SET_APP_ID]: (state, appId) => {
      state.appId = appId;
      caching.session.set('appId', appId);
    },
    [SET_APP_FRAME]: (state, hasFrame) => {
      state.hasFrame = hasFrame;
    },
    [SET_APP_APPINFO]: (state, data) => {
      state.appInfo = data;
      if (data.appName) {
        document.getElementById('indexTitle').innerText = data.appName;
      }
    },
    [RESET_APP]: (state, store) => {
      state.appId = '';
      state.appInfo = {};
      state.hasFrame = true;
      document.getElementById('indexTitle').innerText = store.state.config.layoutSysname || '统一门户';
    },
  },
  actions: {
    changeLoading({ commit }, loading) {
      commit('SET_ERROR', false);
      commit('SET_LOADING', loading);
    },
    changeError({ commit }, error) {
      commit('SET_LOADING', false);
      commit('SET_ERROR', error);
    },
    SetMenuCollapse({ commit }, collapse) {
      commit('SET_MENU_COLLAPSE', collapse);
    },
    ToggleSideBar: ({ commit }) => {
      commit('TOGGLE_SIDEBAR');
    },
    CloseSideBar({ commit }, { withoutAnimation }) {
      commit('CLOSE_SIDEBAR', withoutAnimation);
    },
    ToggleDevice({ commit }, device) {
      commit('TOGGLE_DEVICE', device);
    },
    // 中英文
    setLanguage({ commit }, language) {
      commit('SET_LANGUAGE', language);
    },
    setLocale({ commit }, locale) {
      commit('SET_LOCALE', locale);
    },
    setCollapse({ commit }, unlimitedMenuCollapse) {
      commit('SET_COLLAPSE', unlimitedMenuCollapse);
    },
    setMessageUnread({ commit }, unread) {
      commit('SET_MESSAGE_UNREAD', unread);
    },
    async getAppInfo({ commit, dispatch }, { appId, noFrame, locale }) {
      commit(RESET_APP, this); // 先重置应用信息
      commit(SET_APP_ID, appId);
      commit(SET_APP_FRAME, !Number(noFrame));
      if (locale) {
        commit('SET_LOCALE', locale);
      }
      // 设置水印
      setWatermark(appId);

      // 查询app信息
      let res = {};
      try {
        res = await hussarAxiosRequestUtils.getAction(LayoutApi.getAppDetailById, { appId });
        const member = await hussarAxiosRequestUtils.getAction(LayoutApi.getMemberType, { appId });
        res.data = {
          ...res.data,
          memberType: member.data?.member?.memberType || MEMBER_TYPE.MEMBER,
        };
      } catch (error) {
        console.warn(error);
      }
      if (res.code === 10000) {
        commit(SET_APP_APPINFO, res.data);
        // 当用户为普通用户并且应用禁用时才提示
        if (res.data.appStatus === APP_STATUS && res.data.memberType === MEMBER_TYPE.NORMAL_USER) {
          // 应用状态禁用
          // 提示字段statusDescribe
          if (res.data.statusDescribe) {
            Vue.prototype.$message({
              message: res.data.statusDescribe,
              type: 'error'
            });
          } else {
            Vue.prototype.$message({
              message: '应用已停用，请稍后重试',
              type: 'error'
            });
          }
        }
      } else {
        // 获取应用失败或应用不存在等
        commit(SET_APP_APPINFO, { appStatus: '-1', msg: res.msg });
      }
    }
  }
};

export default app;
