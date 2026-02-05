import Vue from 'vue';
import Vuex from 'vuex';
import { HussarThemeConfigStore } from 'hussar-theme-config';
import { ThemeBaseStore } from 'ThemeBase';
import { HussarBaseUIStore } from 'HussarBaseUIComponent';

Vue.use(Vuex);

const index = new Vuex.Store({
  modules: {
    HussarThemeConfigStore,
    ThemeBaseStore,
    HussarBaseUIStore,
  },
});

export default index;
