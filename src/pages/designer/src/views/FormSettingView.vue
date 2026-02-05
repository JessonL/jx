<template>
  <n-container>
    <n-top-nav
      slot="header"
      tab-active="FormSetting"
      :formType="formType"
    >
      <n-back-button-form-name
        slot="left"
        :form-info="formInfo"
        @click="onBack"
      ></n-back-button-form-name>
    </n-top-nav>
    <n-form-setting
      :app-id="queryObject.appId"
      :form-id="queryObject.formId"
      :form-type="Number(formType)"
      :is-hidden-open-link="isHiddenOpenLink"
      ref="formSetting"
    ></n-form-setting>
  </n-container>
</template>
<script setup>
import { computed, ref } from 'vue';
import { NContainer } from '../components/NContainer/';
import { NTopNav } from '../components/NTopNav/';
import { NFormSetting } from 'NoCodeCore';
import { getQueryString } from '../utils/index';
import NBackButton from '../components/NButtons/NBackButton.vue';
import NBackButtonFormName from '../components/NButtons/NBackButtonFormName.vue';
import store from '../store/index';
import { useFormType } from '../useFormType';
const queryObject = getQueryString();
const formSetting = ref(null);
const formType = useFormType();

const formInfo = computed(() => {
  return store.state.formInfo;
});

const isHiddenOpenLink = computed(() => {
  return store.state.isFormSecrecy && store.state.isSecrecy;
});

// 点击返回
const onBack = () => {
  if (formSetting.value.onLeave) {
    formSetting.value
      .onLeave()
      .then(() => {
        // location.href = 'http://www.baidu.com';
        location.href = queryObject.returnUrl ? decodeURIComponent(queryObject.returnUrl) : `/console/index.html#/appForm?tablePageTitle=应用设计&appId=${queryObject.appId}`;
      })
      .catch(() => {
        console.log('不能离开');
      });
  } else {
  }
};
</script>
