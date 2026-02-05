<template>
  <n-container :class="{ 'single-bpm': !bpmType }">
    <template v-if="bpmType">
      <n-top-nav
        slot="header"
        tab-active="WorkflowDesigner"
        :form-type="formType"
      >
        <n-back-button-form-name
          slot="left"
          :form-info="formInfo"
          @click="onBack"
        ></n-back-button-form-name>
        <n-top-button
          slot="right"
          type="save"
          @click="onSave"
        ></n-top-button>
        <n-top-button
          slot="right"
          type="interview"
          @click="onInterview"
        ></n-top-button>
      </n-top-nav>
    </template>
    <template
      v-else
      slot="header"
    >
      <span class="flow-name">{{ flowName }}</span>
      <n-top-button
        slot="header"
        type="save"
        @click="onSave"
      ></n-top-button>
    </template>
    <n-workflow-designer
      :app-id="queryObject.appId"
      :form-id="queryObject.formId"
      :form-type="Number(formType)"
      ref="workflowDesigner"
    ></n-workflow-designer>
  </n-container>
</template>

<script setup>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue';
import { useRoute, onBeforeRouteLeave } from 'vue-router/composables';
import { NWorkflowDesigner } from 'NoCodeBPMFrame';

import { enableShortcuts, registerKeyFn, unRegisterKeyFn } from '@hussar/app-core-share';
import { NContainer } from '../components/NContainer';
import { NTopNav } from '../components/NTopNav';
import { getQueryString } from '../utils/index';
import NTopButton from '../components/NButtons/NTopButton.vue';
import NFullscreenButton from '../components/NButtons/NFullscreenButton.vue';
import NBackButton from '../components/NButtons/NBackButton.vue';
import NBackButtonFormName from '../components/NButtons/NBackButtonFormName.vue';
import { WorkflowStore } from 'WorkflowComponent';
import store from '../store/index';
import { useFormType } from '../useFormType';

if (!window.isLoadedCommonImport) {
  require('../utils/commonImport');
  window.isLoadedCommonImport = true;
}
if (!window.isLoadedFlowImport) {
  require('../utils/flowImport');
  window.isLoadedFlowImport = true;
}

// 动态注册store
const registerStore = () => {
  if (!store.hasModule('WorkflowStore')) {
    store.registerModule('WorkflowStore', WorkflowStore);
  }
};

const unRegisterStore = () => {
  store.unregisterModule('WorkflowStore');
};

registerStore();

const queryObject = getQueryString();
const workflowDesigner = ref(null);
const fullscreenBtnRef = ref(null);
const formType = useFormType();
const route = useRoute();

const formInfo = computed(() => {
  return store.state.formInfo;
});

const flowName = computed(() => {
  const editorId = route.params.editorId;
  const pageSate = store.state[editorId];
  return editorId && pageSate ? pageSate.rootInstance.props.name : '';
});

// 是否是流程设计器
const bpmType = computed(() => {
  return queryObject.bpmType !== '1';
});

// 点击返回
const onBack = () => {
  if (workflowDesigner.value.onLeave) {
    workflowDesigner.value
      .onLeave()
      .then(() => {
        // done
        location.href = queryObject.returnUrl ? decodeURIComponent(queryObject.returnUrl) : `/console/index.html#/appForm?tablePageTitle=应用设计&appId=${queryObject.appId}`;
      })
      .catch(() => {
        // undo
      });
  }
};
const onSave = () => {
  if (workflowDesigner.value.save) {
    workflowDesigner.value
      .save()
      .then(() => {
        // done
      })
      .catch(() => {
        // undo
      });
  }
};

// 访问
const onInterview = () => {
  window.open(`${location.origin}/hussarAppFrame/?appId=${queryObject.appId}#/form/${queryObject.formId}`);
};
onBeforeRouteLeave((to, from, next) => {
  // 未保存需要提示用户保存，保存之后才可以离开
  if (workflowDesigner.value.onLeave) {
    workflowDesigner.value
      .onLeave()
      .then(() => {
        next();
      })
      .catch(() => {
        next(false);
      });
  } else {
    next();
  }
});
onMounted(() => {
  enableShortcuts();
  registerKeyFn('ctrl-s', onSave);
  registerKeyFn('shift-g', onInterview);
  // registerKeyFn('shift-f', () => {
  //   fullscreenBtnRef.value?.onClick();
  // });
});

onBeforeUnmount(() => {
  unRegisterStore();
  unRegisterKeyFn('ctrl-s');
  // unRegisterKeyFn('shift-f');
  unRegisterKeyFn('shift-g');
});
</script>

