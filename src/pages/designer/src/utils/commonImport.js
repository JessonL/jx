import Vue from 'vue';
import { Empty } from 'BaseCore';
import ProjectCore, { ProjectStore } from 'ProjectCore';
import ComponentEditorCorePlugin from 'ComponentEditorCore';
import ComponentCore, { ComponentLibraryLoader, install as EventInstall, ComponentLibraryStore, EventStore, ConsoleStore } from 'ComponentCore';
import EditorCorePlugin, { ComponentEditorLoader, install as EditorInstall, EditorStore } from 'EditorCore';
import LayoutCorePlugin from 'LayoutCore';
import { RootExtendConfigs } from 'LowCodeFrame';
import { ReferenceStore } from 'ReferenceCore';
import { ScriptStore } from 'ScriptCore';
import { DataStore } from 'DataCore';
import { BaseStore } from 'BaseCore';
import { registeModal } from 'FrameCommon';

import { WorkflowExtendConfigs as WorkflowRootEditorExtendConfigs } from 'NoCodeBPMFrame';
import store from '../store';

// 依赖包样式
import 'BaseCore/dist/BaseCore.css';
import 'ThemeCore/dist/ThemeCore.css';
import 'ThemeBase/dist/ThemeBase.css';
import 'ComponentCore/dist/ComponentCore.css';
import 'ProjectCore/dist/ProjectCore.css';
import 'ComponentEditorCore/dist/ComponentEditorCore.css';
import 'DataCore/dist/DataCore.css';
import 'EditorCore/dist/EditorCore.css';
import 'FormulaCore/dist/FormulaCore.css';
import 'HussarCodeEditor/dist/HussarCodeEditor.css';
import 'FrameCommon/dist/FrameCommon.css';

// 动态注册公共store
const registerStore = () => {
  store.registerModule('BaseStore', BaseStore);
  store.registerModule('DataStore', DataStore);
  store.registerModule('ScriptStore', ScriptStore);
  store.registerModule('ReferenceStore', ReferenceStore);
  store.registerModule('ProjectStore', ProjectStore);
  store.registerModule('ComponentLibraryStore', ComponentLibraryStore);
  store.registerModule('ConsoleStore', ConsoleStore);
  store.registerModule('EventStore', EventStore);
};


for (let i = 0; i < ComponentCore.modals.length; i++) {
  const modal = ComponentCore.modals[i];
  const modalName = `modal${modal.name}`;
  Vue.component(modalName, modal);
  registeModal(modalName);
}

registerStore();

Vue.component('Empty', Empty);
Vue.use(EditorCorePlugin);
Vue.use(ComponentEditorCorePlugin);
Vue.use(ComponentEditorCorePlugin);
Vue.use(LayoutCorePlugin, { store });

const baseLib = ComponentLibraryLoader(Vue, store, ProjectCore, RootExtendConfigs);
ComponentEditorLoader(Vue, store, ProjectCore, baseLib, WorkflowRootEditorExtendConfigs);

EditorInstall(Vue, store);
EventInstall(Vue, store);
