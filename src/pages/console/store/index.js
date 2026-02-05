import Vue from 'vue';
import Vuex from 'vuex';
import app from '@/pages/console/store/modules/app';
import user from '@/pages/console/store/modules/user';
import permission from '@/pages/console/store/modules/permission';
import elPermission from '@/pages/console/store/modules/elPermission';
import tagsView from '@/pages/console/store/modules/tagsView';
import navigation from '@/pages/console/store/modules/navigation';
import { config } from 'hussar-config';
import { ThemeBaseStore } from 'ThemeBase';
import { svgStore } from 'hussar-icon';
import { setWindowParam } from 'hussar-base';
import getters from '@/pages/console/store/getters';
import { HussarBaseUIStore } from 'HussarBaseUIComponent';
import { EchartsBaseUIStore } from 'EchartsBaseUIComponent';
import * as regionSelect from '@/pages/console/api/regionSelect.js';
import * as userOrg from '@/pages/console/api/userOrg.js';
import EventsStorePlugin from './EventsStorePlugin';

HussarBaseUIStore.state.APIS = {
  ...regionSelect,
  ...userOrg
};

EchartsBaseUIStore.state.APIS = {
  ...regionSelect,
  ...userOrg
};

Vue.use(Vuex);

const index = new Vuex.Store({
  modules: {
    app,
    user,
    permission,
    tagsView,
    navigation,
    elPermission,
    config,
    svgStore,
    ThemeBaseStore,
    HussarBaseUIStore,
    EchartsBaseUIStore
  },
  plugins: [
    EventsStorePlugin
  ],
  getters,
  actions: {
    ResetState({ commit }) {
      // 重置permission的state
      commit('RESET_PERMISSION_STATE');
      // 重置user的state
      commit('RESET_USER_STATE');
    }

  }
});
setWindowParam('consoleStore', index, {});
export default index;
