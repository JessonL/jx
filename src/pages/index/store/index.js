import Vue from 'vue';
import Vuex from 'vuex';
import app from '@/pages/index/store/modules/app';
import user from '@/pages/index/store/modules/user';
import pluginsBaseComponent from '@/pages/index/store/modules/pluginsBaseComponent';
import tagsView from '@/pages/index/store/modules/tagsView';
import navigation from '@/pages/index/store/modules/navigation';
import elPermission from '@/pages/index/store/modules/elPermission';
// import { workStationConfig } from 'hussar-workstation-config';
import workStationConfig from 'hussar-workstation-config/dist/hussar-workstation-config-store.common';
import { config, configIndex } from 'hussar-config/dist/hussar-config-store.common';
// import { config, configIndex } from 'hussar-config';
// import HussarThemeConfigStore from 'hussar-theme-config/dist/hussar-theme-config-store.common';
import { HussarThemeConfigStore } from 'hussar-theme-config';
import { ThemeBaseStore } from 'ThemeBase';
import { svgStore } from 'hussar-icon';
import { setWindowParam } from 'hussar-base';
import getters from '@/pages/index/store/getters';
import microAppStore from '@/qiankun/store/microAppStore';
import { isMainApp } from '@/qiankun/helper';

// import { HussarBaseUIStore } from 'HussarBaseUIComponent';
// import { EchartsBaseUIStore } from 'EchartsBaseUIComponent';
// import * as APIS from '@/pages/index/api/lowcode/regionSelect.js';
// import * as personDeptAPIS from '@/pages/index/api/lowcode/personDeptSelect.js';
// import * as sceneAPIS from '@/pages/index/api/lowcode/customConfig.js';
// import * as UploadFileAPIS from '@/pages/index/api/lowcode/UploadFile.js';

// HussarBaseUIStore.state.APIS = APIS;
// HussarBaseUIStore.state.personDeptAPIS = personDeptAPIS;
// HussarBaseUIStore.modules.scene.state.APIS = sceneAPIS;
// HussarBaseUIStore.modules.upload.state.APIS = UploadFileAPIS;
// EchartsBaseUIStore.state.APIS = APIS;

Vue.use(Vuex);

const modules = {
  app,
  user,
  pluginsBaseComponent,
  tagsView,
  navigation,
  config,
  configIndex,
  svgStore,
  HussarThemeConfigStore,
  // EchartsBaseUIStore,
  ThemeBaseStore,
  // HussarBaseUIStore,
  elPermission,
  workStationConfig
};

if (isMainApp()) {
  modules.microAppStore = microAppStore;
}

const index = new Vuex.Store({
  modules,
  getters,
  actions: {
    IndexResetState({ commit }) {
      // 重置permission的state
      commit('RESET_PERMISSION_STATE');
      // 重置user的state
      commit('RESET_USER_STATE');
    },
    // eslint-disable-next-line no-empty-pattern
    async initComponent({}, result) {
      // 获取工作台组件
      const widgetsPromiseArray = await result.map((item) => {
        return import('@/pages/index/utils/workstationAssemblyMain').then((components) => {
          // components是Promise对象数组
          return {
            component: components[item.assemblyIdentifying],
            name: item.assemblyIdentifying
          };
        });
      });
      // 解构Promise对象数组并且维护成为对象
      const workstationConfigAssembly = (await Promise.all(widgetsPromiseArray)).reduce((components, widget) => {
        components[widget.name] = widget.component;
        return components;
      }, {});

      return workstationConfigAssembly;
    }
  }
});
setWindowParam('hussarStore', index, {});
export default index;
