import Vue from 'vue';

import { FileTreeNode } from 'BaseCore';
import { CreateCustomLink, DealAllDefaultStyle } from 'ThemeCore';

import ProjectCore, { FilesLoader, PageFiles, TemplateLibraryLoader } from 'ProjectCore';
import ComponentCore, { ComponentLibraryLoader, ComponentActionLoader, ComponentActionLoadHandler } from 'ComponentCore';
import { ComponentEditorLoader } from 'EditorCore';
import { StyleMixins, toolsRegister, ContextMenuLoader, ContextMenus } from 'LayoutCore';
import { registeModal } from 'FrameCommon';
import ElementUIComponent from 'ElementUIComponent';
import LowCodeFramePlugin, { RootExtendConfigs, ElementExtendConfigs } from 'LowCodeFrame';
import { NExtCompIcon, NSvgComIcon } from 'NoCodeComponent';
import store from '../store';
// 扩展组件
import './initExtComp';

/* 大纲图标库 */
import '../assets/fonts/axeEleStructure/iconfont';

import 'ElementUIComponent/dist/ElementUIComponent.css';

Vue.component('NExtCompIcon', NExtCompIcon);
Vue.component('NSvgComIcon', NSvgComIcon);
Vue.use(LowCodeFramePlugin, { store });

// 注册文件类型
FilesLoader(store, PageFiles['WebPage']);

// 引入element ui库组件
store.commit('seIsFreeLayoutFormDesigner', true);
ElementUIComponent.components = ElementUIComponent.lowCodeComponents;
ElementUIComponent.staticComponent = ElementUIComponent.lowCodeStaticComponent;
ElementUIComponent.categories = ElementUIComponent.lowCodeCategories;
TemplateLibraryLoader(Vue, store, ElementUIComponent, 'WebPage');
const elementLib = ComponentLibraryLoader(Vue, store, ElementUIComponent, ElementExtendConfigs, { onlystyle: [StyleMixins] });
ComponentEditorLoader(Vue, store, ElementUIComponent, elementLib, {});
ComponentActionLoader(Vue, store, ElementUIComponent, elementLib, {});

// 注册弹出层
for (let i = 0; i < ElementUIComponent.modals.length; i++) {
  const modal = ElementUIComponent.modals[i];
  const modalName = `modal${ElementUIComponent.namespace}${modal.name}`;
  Vue.component(modalName, modal);
  registeModal(modalName);
}
// 选中框悬浮工具栏注册
if (ElementUIComponent.tools) {
  for (let i = 0; i < ElementUIComponent.tools.length; i++) {
    const tool = ElementUIComponent.tools[i];
    const toolName = `tool${ElementUIComponent.namespace}${tool.name}`;
    Vue.component(toolName, tool);
    toolsRegister(toolName);
  }
}

// 注册右键菜单
ContextMenuLoader(store, ContextMenus);
ContextMenuLoader(store, ElementUIComponent.ContextMenus);

store.$regInstanceLoadHandlers(ComponentActionLoadHandler);

const allComponentLibs = [ElementUIComponent];
// 根组件可适配的组件库
const adaptiveLib = {
  WebPage: {
    libs: [ElementUIComponent.namespace],
    desc: 'Web页面组件库',
    pageTypeLibs: {
      [FileTreeNode.PAGE_TYPE.FORM]: [ElementUIComponent.namespace],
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
// 预览主题色更新
if (curScheme?.themeColor?.WebPage) {
  curScheme.themeColor.WebPage.forEach((item) => {
    if (item.colors) {
      Object.keys(item.colors).forEach((key) => {
        document.documentElement.style.setProperty(`--pre-${key}`, item.colors[key].color);
      });
    }
    if (item.colorsGroup?.length) {
      item.colorsGroup.forEach((group) => {
        if (group.colors) {
          Object.keys(group.colors).forEach((key) => {
            document.documentElement.style.setProperty(`--pre-${key}`, group.colors[key].color);
          });
        }
      });
    }
  });
}
