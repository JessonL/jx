<template>
  <n-container>
    <n-top-nav
      slot="header"
      tab-active="ViewDesigner"
      :formType="formType"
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
    <n-view-designer
      :app-id="queryObject.appId"
      :form-id="queryObject.formId"
      :form-type="formType"
      ref="viewDesigner"
    />
  </n-container>
</template>
<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue';
import { NContainer } from '../components/NContainer/';
import { NTopNav } from '../components/NTopNav/';
import { NViewDesigner } from 'NoCodeCore';
import { onBeforeRouteLeave } from 'vue-router/composables';
import { getQueryString } from '../utils/index';
import { enableShortcuts, registerKeyFn, unRegisterKeyFn } from '@hussar/app-core-share';
import NTopButton from '../components/NButtons/NTopButton.vue';
import NFullscreenButton from '../components/NButtons/NFullscreenButton.vue';
import NBackButton from '../components/NButtons/NBackButton.vue';
import NBackButtonFormName from '../components/NButtons/NBackButtonFormName.vue';
import store from '../store/index';
import { useFormType } from '../useFormType';
const queryObject = getQueryString();
const viewDesigner = ref(null);
const fullscreenBtnRef = ref(null);
const formType = useFormType();

const formInfo = computed(() => {
  return store.state.formInfo;
});

// 点击返回
const onBack = () => {
  if (viewDesigner.value.onLeave) {
    viewDesigner.value
      .onLeave()
      .then(() => {
        // done
        location.href = queryObject.returnUrl ? decodeURIComponent(queryObject.returnUrl) : `/console/index.html#/appForm?tablePageTitle=应用设计&appId=${queryObject.appId}`;
      })
      .catch(() => {
        // todo
      });
  } else {
    // todo
  }
};

// 访问
const onInterview = () => {
  window.open(`${location.origin}/hussarAppFrame/?appId=${queryObject.appId}#/form/${queryObject.formId}`);
};

// 保存
const onSave = () => {
  if (viewDesigner.value.save) {
    viewDesigner.value
      .save()
      .then(() => {})
      .catch(() => {});
  }
};

onBeforeRouteLeave((to, from, next) => {
  // 未保存需要提示用户保存，保存之后才可以离开
  if (viewDesigner.value.onLeave) {
    viewDesigner.value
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
  unRegisterKeyFn('ctrl-s');
  // unRegisterKeyFn('shift-f');
  unRegisterKeyFn('shift-g');
});
</script>
