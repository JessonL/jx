import Vue from 'vue';
import VueRouter from 'vue-router';
import { getQueryString } from '../utils/index';
// import { OuterVisualLayoutEditor, OuterVisualLayoutEditorWorkflow } from 'LayoutCore';
// import { OuterWorkflowAuthConfigLeft, OuterWorkflowAuthConfigRight } from 'EditorCore';
// import { OuterVisualDataModel } from 'DataModelBase';
// import FormDesignerView from '../views/FormDesignerView.vue';
// import ViewDesignerView from '../views/ViewDesignerView.vue';

Vue.use(VueRouter);

const originalPush = VueRouter.prototype.push;
VueRouter.prototype.push = function push(location) {
  return originalPush.call(this, location).catch((err) => err);
};

const queryObject = getQueryString();
let routes = [];

// 流程设计器模式
if (queryObject.bpmType === '1') {
  routes = [
    {
      path: '/',
      name: 'Home',
      redirect: '/workflow-designer/:editorId?',
    },
    {
      path: '/workflow-designer/:editorId?',
      name: 'WorkflowDesigner',
      component: () => import(/* webpackChunkName: "WorkflowDesignerView"  */ '../views/WorkflowDesignerView.vue'),
    },
  ];
} else {
  routes = [
    {
      path: '/',
      name: 'Home',
      redirect: '/form-designer',
    },
    {
      path: '/form-designer',
      name: 'FormDesigner',
      component: () => import(/* webpackChunkName: "FormDesignerView"  */ '../views/FormDesignerView.vue'),
    },
    {
      path: '/free-layout-form-designer/:editorId?',
      name: 'FreeLayoutFormDesigner',
      component: () => import(/* webpackChunkName: "FreeLayoutFormDesigner"  */ '../views/FreeLayoutFormDesignerView.vue'),
    },  
    {
      path: '/view-designer',
      name: 'ViewDesigner',
      component: () => import(/* webpackChunkName: "ViewDesignerView"  */ '../views/ViewDesignerView.vue'),
    },
    {
      path: '/workflow-designer/:editorId?',
      name: 'WorkflowDesigner',
      component: () => import(/* webpackChunkName: "WorkflowDesignerView"  */ '../views/WorkflowDesignerView.vue'),
    },
    {
      path: '/404',
      component: () => import('../views/404.vue'),
      hidden: true,
    },
    {
      path: '/form-setting',
      name: 'FormSetting',
      redirect: '/form-setting/data-title-summary',
      component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/FormSettingView.vue'),
      children: [
        {
          path: 'data-title-summary',
          name: 'NDataSummary',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/DataSummary.vue'),
        },
        {
          path: 'field-control',
          name: 'NFieldControl',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/FieldControl.vue'),
        },
        {
          path: 'submit-from',
          name: 'NFormSubmit',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/SubmitForm.vue'),
        },
        {
          path: 'link-list',
          name: 'NLinkList',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/LinkList.vue'),
        },
        {
          path: 'hidden-rules',
          name: 'NHiddenRules',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/HiddenRules.vue'),
        },
        {
          path: 'form-permissions',
          name: 'NFormPermissions',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/FormPermissions.vue'),
        },
        {
          path: 'business-rules',
          name: 'NBusinessRules',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/BusinessRules.vue'),
        },
        {
          path: 'open-link',
          name: 'NOpenLink',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/OpenLink.vue'),
        },
        {
          path: 'custom-button',
          name: 'NCustomButton',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/CustomButton.vue'),
        },
        {
          path: 'form-check',
          name: 'NFormCheck',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/FormCheck.vue'),
        },
        {
          path: 'message-push',
          name: 'NMessagePush',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/MessagePush.vue'),
        },
        {
          path: 'print',
          name: 'NPrintTemplates',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/PrintTemplates.vue'),
        },
        {
          path: 'data-push',
          name: 'NDataPush',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/DataPush.vue'),
        },
        {
          path: 'data-fetch',
          name: 'NDataFetch',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/DataFetch.vue'),
        },
        {
          path: 'config-external-interfaces',
          name: 'NConfigExternalInterfaces',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/ConfigExternalInterfaces.vue'),
        },
        {
          path: 'data-template',
          name: 'NDataExoprtTemplate',
          component: () => import(/* webpackChunkName: "FormSettingView"  */ '../views/SettingViews/DataTemplate.vue'),
        },
      ],
    },
    {
      path: '/business-rule-designer',
      name: 'BusinessRuleDesigner',
      component: () => import(/* webpackChunkName: "BusinessRuleDesignerView"  */ '../views/BusinessRuleDesignerView.vue'),
    },
    {
      path: '/pt',
      name: 'PrintDesigner',
      component: () => import(/* webpackChunkName: "PrintDesignerView"  */ '../views/PrintDesignerView.vue'),
    },
    {
      path: '/export-template-designer',
      name: 'ExportTemplateDesigner',
      component: () => import(/* webpackChunkName: "PrintDesignerView"  */ '../views/ExportTemlpateDesignerView.vue'),
    },
  ];
}

const router = new VueRouter({
  routes,
});
export default router;
