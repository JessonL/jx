import Vue from 'vue';
import { ComponentCategory, Component, FieldEditorCategory } from 'ComponentCore';
import { ComponentEditorLoader } from 'EditorCore';
import { commonExtendEditor } from 'LowCodeFrame';
import { getAllExtEntry, setExtWidgets, KEY_SCHEMA_TYPE } from '@hussar/app-core-share';
import { getDevelopWidgets } from '../api/form.api';
import store from '../store';
import EDITOR_MAPPING from '../enum/editorMapping';

function extWidgetsRef(extEntryRef) {
  return Object.entries(extEntryRef)
    .filter(([, manifest]) => manifest.type === KEY_SCHEMA_TYPE.EXT)
    .filter(([, manifest]) => {
      // eslint-disable-next-line no-underscore-dangle
      if (manifest.__local) {
        return true;
      }
      return manifest.delFlag === '0';
    })
    .map(([, manifest]) => manifest.options.schema);
}

function dealExtConfig(extEntryRef, widget) {
  const comp = {};
  const extConfig = extEntryRef[widget.props.extname];
  // 处理基础分类编辑器
  const properties = extConfig.options.property;
  properties.forEach((panel) => {
    const panelCateName = `${panel.value}EditorsInCategory`;
    const panelCateMapName = `${panel.value}Editors`;
    comp[panelCateName] = [];
    comp[panelCateMapName] = {};
    if (!panel.children) {
      return;
    }
    panel.children.forEach((cate) => {
      const newCate = new FieldEditorCategory({
        name: cate.name,
        editors: [],
      });
      if (cate.name === '宽度') {
        newCate.name = '样式';
      }
      if (!cate.children) {
        return;
      }
      cate.children.forEach((editor) => {
        const newEditor = EDITOR_MAPPING[editor];
        if (newEditor) {
          newCate.editors.push(newEditor);
          const { field } = newEditor;
          comp[panelCateMapName][field] = newEditor;
        }
      });
      comp[panelCateName].push(newCate);
    });
    // 高级配置添加关联
    if (panel.value === 'advance') {
      const newCate = commonExtendEditor.RELATED_EDITOR;
      comp[panelCateName].push(newCate);
    }
  });
  // 处理组件默认值
  comp.defaultValues = { width: 200, height: 60 };
  comp.defaultValues.props = _.cloneDeep(widget.props);
  return comp;
}

function getExtCategory(extEntryRef, extWidgets) {
  const extCate = new ComponentCategory({
    name: 'ext',
    label: '扩展组件',
    components: [],
  });
  if (extWidgets.length > 0) {
    extWidgets.forEach((widget) => {
      const { extname } = widget.props;
      const compInfo = dealExtConfig(extEntryRef, widget);
      const component = new Component({
        label: widget.label,
        name: 'JXDNExtWidget',
        qualifiedName: extname,
        shortCode: 'ext',
        virtualField: widget.virtualField,
        ...compInfo,
      });
      component.defaultValues = compInfo.defaultValues;
      component.advanceEditors = compInfo.advanceEditors;
      component.baseEditors = compInfo.baseEditors;
      store.commit('ComponentLibraryStore/addComponents', component);
      extCate.components.push(component);
    });
  }
  return extCate;
}

// 获取扩展组件
getDevelopWidgets().then((res) => {
  if (res.success) {
    setExtWidgets(res.data);
    store.commit('setIsLoadedExt', true);

    const extEntryRef = getAllExtEntry();
    const extWidgets = extWidgetsRef(extEntryRef);
    const extCategory = getExtCategory(extEntryRef, extWidgets);
    store.commit('ComponentLibraryStore/setNExtCategory', extCategory);
    const components = {};
    extCategory.components.forEach((item) => {
      components[item.qualifiedName] = item;
    });
    if (store.state.ComponentLibraryStore.componentsIndex.JXDNExtWidget) {
      Vue.set(components, 'JXDNExtWidget', store.state.ComponentLibraryStore.componentsIndex.JXDNExtWidget);
    }
    ComponentEditorLoader(Vue, store, null, { components }, {});
  }
});
