import { FileTreeNode } from 'BaseCore';
import { CreateCustomLink, DealAllDefaultStyle } from 'ThemeCore';

import ProjectCore, { FilesLoader } from 'ProjectCore';
import { WorkflowExtendConfigs, WorkflowComponentExtendConfigs, WorkflowFile, WorkflowExtendEditors, NoCodeWorkflowComponents } from 'NoCodeBPMFrame';
import WorkflowComponent from 'WorkflowComponent';
import WorkflowInternetComponent from 'WorkflowInternetComponent';
import { ComponentLibraryLoader } from 'ComponentCore';
import { ComponentEditorLoader } from 'EditorCore';
import { StyleMixins, toolsRegister, hoverToolsRegister } from 'LayoutCore';
import Vue from 'vue';
import store from '../store';

import 'WorkflowComponent/dist/WorkflowComponent.css';
import 'WorkflowInternetComponent/dist/WorkflowInternetComponent.css';

FilesLoader(store, WorkflowFile);

// 选中框悬浮工具栏注册
if (WorkflowComponent.tools) {
  for (let i = 0; i < WorkflowComponent.tools.length; i++) {
    const tool = WorkflowComponent.tools[i];
    const toolName = `tool${WorkflowComponent.namespace}${tool.name}`;
    Vue.component(toolName, tool);
    toolsRegister(toolName);
  }
}
if (WorkflowInternetComponent.tools) {
  for (let i = 0; i < WorkflowInternetComponent.tools.length; i++) {
    const tool = WorkflowInternetComponent.tools[i];
    const toolName = `tool${WorkflowInternetComponent.namespace}${tool.name}`;
    Vue.component(toolName, tool);
    toolsRegister(toolName);
  }
}
if (WorkflowInternetComponent.hoverTools) {
  for (let i = 0; i < WorkflowInternetComponent.hoverTools.length; i++) {
    const tool = WorkflowInternetComponent.hoverTools[i];
    const toolName = `hoverTool${WorkflowInternetComponent.namespace}${tool.name}`;
    Vue.component(toolName, tool);
    hoverToolsRegister(toolName);
  }
}

// 扩展编辑器注册
Object.keys(WorkflowExtendEditors).map((item) => Vue.component(item, WorkflowExtendEditors[item]));

// 引入workflow库组件
Object.keys(WorkflowComponent.components).forEach((key) => {
  if (!NoCodeWorkflowComponents.includes(key)) {
    delete WorkflowComponent.components[key];
  }
});
Object.keys(WorkflowComponent.staticComponent).forEach((key) => {
  if (!NoCodeWorkflowComponents.includes(key)) {
    delete WorkflowComponent.staticComponent[key];
  }
});
const workflowLib = ComponentLibraryLoader(Vue, store, WorkflowComponent, {}, { onlystyle: [StyleMixins] });
ComponentEditorLoader(Vue, store, WorkflowComponent, workflowLib, WorkflowComponentExtendConfigs);

// 引入WorkflowInternet库组件
Object.keys(WorkflowInternetComponent.components).forEach((key) => {
  if (!NoCodeWorkflowComponents.includes(key)) {
    delete WorkflowInternetComponent.components[key];
  }
});
Object.keys(WorkflowInternetComponent.staticComponent).forEach((key) => {
  if (!NoCodeWorkflowComponents.includes(key)) {
    delete WorkflowInternetComponent.staticComponent[key];
  }
});
const workflowInternetLib = ComponentLibraryLoader(Vue, store, WorkflowInternetComponent, WorkflowComponentExtendConfigs);
ComponentEditorLoader(Vue, store, WorkflowInternetComponent, workflowInternetLib, WorkflowComponentExtendConfigs);

const allComponentLibs = [WorkflowComponent, WorkflowInternetComponent];
// 根组件可适配的组件库
const adaptiveLib = {
  Workflow: {
    libs: [WorkflowComponent.namespace],
    desc: '工作流组件库',
    pageTypeLibs: {
      [FileTreeNode.FLOWSTYLE_TYPE.INTERNET]: [WorkflowInternetComponent.namespace],
    },
  },
};
store.commit('ProjectStore/setFileAdaptiveLib', adaptiveLib);

// 初始化组件库默认样式
const initDefaultStyle = function (curScheme) {
  const { allComponents } = DealAllDefaultStyle(curScheme, adaptiveLib, allComponentLibs, store);
  return allComponents;
};

const curScheme = store.state.SchemeStore.currentScheme;
const { allComponents, componentsByPageType } = initDefaultStyle(curScheme);
// 生成组件自定义样式
CreateCustomLink(curScheme, allComponents, componentsByPageType);
