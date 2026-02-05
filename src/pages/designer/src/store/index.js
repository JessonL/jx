import Vue from 'vue';
import Vuex from 'vuex';
import { InstanceLoadFactoryStorePlugin, ContextMenuFactoryPlugin, InstancetNeedSelectionPlugin } from 'LayoutCore';
import { NoCodeCoreStoreMixin } from 'NoCodeCore';
import { LowCodeFrameStoreMixin } from 'LowCodeFrame';
import { HussarBaseUIStore } from 'HussarBaseUIComponent';
import { setWindowParam } from 'hussar-base';
import { ThemeBaseStore } from 'ThemeBase';
import { FilesFactoryPlugin } from 'ProjectCore';
import { EditorStore } from 'EditorCore';
import { ComponentLibraryStorePlugin, AdaptionStateFactoryStorePlugin, EventFactoryStorePlugin } from 'ComponentCore';
import { EventsStorePlugin } from 'BaseCore';
import { SchemeStore } from 'ThemeCore';
import { ReferenceStore } from 'ReferenceCore';
import { FrameStoreMixin } from 'FrameCommon';
import * as FormAPI from '../api/form.api';

Vue.use(Vuex);

const index = new Vuex.Store({
  state: {
    ...NoCodeCoreStoreMixin.state,
    ...FrameStoreMixin.state,
    ...LowCodeFrameStoreMixin.state,
    formInfo: {},
  },
  mutations: {
    ...NoCodeCoreStoreMixin.mutations,
    ...FrameStoreMixin.mutations,
    ...LowCodeFrameStoreMixin.mutations,
    setFormInfo(state, info) {
      state.formInfo = info;
      document.title = `可视化设计器 - ${info.title}`;
    },
  },
  actions: {
    ...NoCodeCoreStoreMixin.actions,
    ...FrameStoreMixin.actions,
    ...LowCodeFrameStoreMixin.actions,
    getFormBaseInfo({ commit }, { formId }) {
      return new Promise((resolve, reject) => {
        FormAPI.getFormInfo(formId)
          .then((res) => {
            if (res?.errorCode === 10000) {
              commit('setFormInfo', res.data);
              resolve(res);
            } else {
              reject('获取表单信息失败');
            }
          })
          .catch((error) => {
            reject(error);
          });
      });
    },
  },
  modules: {
    EditorStore,
    HussarBaseUIStore,
    SchemeStore,
    ThemeBaseStore,
    ReferenceStore,
  },
  plugins: [EventsStorePlugin, ComponentLibraryStorePlugin, EventFactoryStorePlugin, InstanceLoadFactoryStorePlugin, ContextMenuFactoryPlugin, InstancetNeedSelectionPlugin, AdaptionStateFactoryStorePlugin, FilesFactoryPlugin],
});

setWindowParam('hussarStore', index, {});
export default index;
