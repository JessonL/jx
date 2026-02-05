import { caching } from 'hussar-base';
import { useI18nInternat, setCacheI18nData } from 'hussar-i18n';
const SIDEBAR_OPEN = 0; // 侧边栏展开
const SIDEBAR_CLOSE = 1; // 侧边栏折叠
const app = {
  state: {
    // 中英文
    internationalization: caching.session.get('internationalization') || 'zh-CN',
    locale: caching.local.get('langActive') || 'zh-CN',
    i18nData: {},
    sidebar: {
      opened: !+caching.session.get('consoleSidebarStatus'),
      withoutAnimation: false,
      isOpenMenu: true
    },
    device: 'desktop',
    exportOfflineApp: caching.session.get('HussarExportOfflineApp') === null ? [] : caching.session.get('HussarExportOfflineApp'), // 正在导出到线下环境的应用
    exportProApp: caching.session.get('HussarExportProApp') === null ? [] : caching.session.get('HussarExportProApp'), // 正在导出到生产环境的应用
    // 所级应用
    exportOfflineApp1: caching.session.get('HussarExportOfflineApp1') === null ? [] : caching.session.get('HussarExportOfflineApp1'), // 正在导出到线下环境的应用
    exportProApp1: caching.session.get('HussarExportProApp1') === null ? [] : caching.session.get('HussarExportProApp1') // 正在导出到生产环境的应用
  },
  mutations: {
    SET_I18N_DATA: (state, data) => {
      const { useLangList } = useI18nInternat();
      return useLangList().then((i18nData) => {
        // console.log('vuexStore更新语种列表', i18nData);
        // 设置缓存语种列表（可配合语言包更新使用）
        setCacheI18nData({ data: i18nData });
        state.i18nData = i18nData;
      });
    },
    SET_LOCALE: (state, locale) => {
      if (locale) {
        // initI18n_public(locale);
      }
      state.locale = locale || 'zh-CN';
    },
    // 中英文
    SET_LANGUAGE: (state, language) => {
      state.internationalization = language;
      caching.session.set('internationalization', language);
    },
    CHANGE_MENU: (state, value) => {
      state.sidebar.isOpenMenu = value;
    },
    TOGGLE_SIDEBAR: state => {
      if (state.sidebar.opened) {
        caching.session.set('consoleSidebarStatus', SIDEBAR_CLOSE);
      } else {
        caching.session.set('consoleSidebarStatus', SIDEBAR_OPEN);
      }
      state.sidebar.opened = !state.sidebar.opened;
      state.sidebar.withoutAnimation = false;
    },
    CLOSE_SIDEBAR: (state, withoutAnimation) => {
      caching.session.set('consoleSidebarStatus', SIDEBAR_CLOSE);
      state.sidebar.opened = false;
      state.sidebar.withoutAnimation = withoutAnimation;
    },
    TOGGLE_DEVICE: (state, device) => {
      state.device = device;
    },
    SET_EXPORTOFFLINE: (state, appId) => {
      state.exportOfflineApp.push(appId);
      console.log(state.exportOfflineApp.join(), 'state.exportOfflineApp.join()');
      caching.session.set('HussarExportOfflineApp', state.exportOfflineApp.join());
    },
    SET_EXPORTPRO: (state, appId) => {
      state.exportProApp.push(appId);
      caching.session.set('HussarExportProApp', state.exportProApp.join());
    },
    DEL_EXPORTOFFLINE: (state, appId) => {
      state.exportOfflineApp.forEach((item, index) => {
        if (item === appId) {
          state.exportOfflineApp.splice(index, 1);
        }
      });
      console.log(state.exportOfflineApp.join(), 'state.exportOfflineApp.join(0)');
      caching.session.set('HussarExportOfflineApp', state.exportOfflineApp.join());
    },
    DEL_EXPORTPRO: (state, appId) => {
      state.exportProApp.forEach((item, index) => {
        if (item === appId) {
          state.exportProApp.splice(index, 1);
        }
      });
      caching.session.set('HussarExportProApp', state.exportProApp.join());
    }
  },
  actions: {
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
    setI18nData({ commit }, data) {
      commit('SET_I18N_DATA');
    }
  }
};

export default app;
