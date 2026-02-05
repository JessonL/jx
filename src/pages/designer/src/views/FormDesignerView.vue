<template>
  <n-container>
    <n-top-nav
      slot="header"
      tab-active="FormDesigner"
      :formType="formType"
    >
      <n-back-button-form-name
        editable
        slot="left"
        :form-info="formInfo"
        @click="onBack"
      ></n-back-button-form-name>
      <n-top-button
        slot="right"
        type="save"
        @click="debouncedSave"
      ></n-top-button>
      <n-top-button
        slot="right"
        type="preview"
        @click="onPreview"
      ></n-top-button>
      <n-top-button
        slot="right"
        type="interview"
        @click="onInterview"
      ></n-top-button>
      <!-- <n-fullscreen-button
        ref="fullscreenBtnRef"
        slot="right"
      /> -->
    </n-top-nav>
    <n-form-designer
      :app-id="queryObject.appId"
      :form-id="queryObject.formId"
      :form-type="Number(formType)"
      :title="formInfo.title"
      :features="features"
      ref="formDesigner"
    />
  </n-container>
</template>
<script setup>
import * as _ from 'lodash';
import { computed, onBeforeMount, onMounted, onBeforeUnmount, ref } from 'vue';
import { NFormDesigner } from 'NoCodeCore';
import { onBeforeRouteLeave } from 'vue-router/composables';
import { NContainer } from '../components/NContainer/';
import { NTopNav } from '../components/NTopNav/';
import { getQueryString } from '../utils/index';
import { registerKeyFn, unRegisterKeyFn, disableShortcuts, enableShortcuts } from '@hussar/app-core-share';
import store from '../store/index';
import NTopButton from '../components/NButtons/NTopButton.vue';
import NFullscreenButton from '../components/NButtons/NFullscreenButton.vue';
import NBackButton from '../components/NButtons/NBackButton.vue';
import NBackButtonFormName from '../components/NButtons/NBackButtonFormName.vue';
import editFormInfo from './DesignerView/editFormInfo.vue';
import { deleteHistory, getFormList, getFormGroupList, getDetailById } from '../api/form.api.js';
import getFeatures from '../utils/features';
import { useFormType } from '../useFormType';
import { baseDialog } from '../components/JXDBaseDialog';
import { KEY_GROUP_DEFAULT_ID } from '../enum/index.js';

const queryObject = getQueryString();
const formDesigner = ref(null);
const fullscreenBtnRef = ref(null);
const formType = useFormType();
// 表单所在应用的所有表单分组
const formGroupList = ref([]);
// 表单详细信息
const formDetail = ref({});

const formInfo = computed(() => {
  return store.state.formInfo;
});

const features = getFeatures();

// 点击返回
const onBack = () => {
  if (formDesigner.value.onLeave) {
    formDesigner.value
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

// 点击保存
const debouncedSave = _.debounce(
  async () => {
    formDesigner.value.save().catch((err) => {
      console.log(err);
    });
  },
  2000,
  { leading: true }
);

// 获取所有分组
const getGroupList = () => {
  getFormGroupList(formDetail.value.appId)
    .then((res) => {
      if (res.code === 10000) {
        formGroupList.value = res.data;
        if (!formGroupList.value.find((item) => item.id === KEY_GROUP_DEFAULT_ID)) {
          formGroupList.value.unshift({
            groupName: '未分组',
            id: KEY_GROUP_DEFAULT_ID,
          });
        }
      }
      baseDialog().show({
        title: '修改表单',
        width: '368px',
        component: editFormInfo,
        componentProps: {
          formItem: formDetail.value,
          formGroupList: formGroupList.value,
        },
        dialogClass: 'edit-form-dialog',
        completeFn: () => {
          debouncedSave();
        },
        closeFn: () => {},
      });
    })
    .catch((err) => {
      console.warn(err);
    });
};

// 访问
const onInterview = () => {
  window.open(`${location.origin}/hussarAppFrame/?appId=${queryObject.appId}#/form/${queryObject.formId}`);
};

const onPreview = () => {
  disableShortcuts();
  formDesigner.value.preview &&
    formDesigner.value.preview({
      closeFn: () => {
        enableShortcuts();
      },
    });
};
onBeforeRouteLeave((to, from, next) => {
  // 未保存需要提示用户保存，保存之后才可以离开
  if (formDesigner.value.onLeave) {
    formDesigner.value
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

const deleteHistoryEvent = () => {
  deleteHistory(queryObject.formId)
    .then((res) => {
      return !!(res && res.data);
    })
    .catch((error) => {
      console.log(error);
    });
};

onBeforeMount(() => {
  deleteHistoryEvent();
  document.addEventListener('unload', deleteHistoryEvent, false);
});

onMounted(() => {
  enableShortcuts();
  registerKeyFn('ctrl-s', debouncedSave);
  registerKeyFn('ctrl-p', onPreview);
  registerKeyFn('shift-g', onInterview);
  // registerKeyFn('shift-f', () => {
  //   fullscreenBtnRef.value?.onClick();
  // });
});

onBeforeUnmount(() => {
  document.removeEventListener('unload', deleteHistoryEvent);
  unRegisterKeyFn('ctrl-s');
  unRegisterKeyFn('ctrl-p');
  // unRegisterKeyFn('shift-f');
  unRegisterKeyFn('shift-g');
});
</script>
