<template>
  <n-data-exoprt-template
    ref="dataTemplates"
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-data-exoprt-template>
</template>
<script setup>
import { NDataExoprtTemplate } from 'NoCodeCore';
import { ref } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router/composables';
import { getQueryString } from '../../utils/index';
import { useFormType } from '../../useFormType';
const queryObject = getQueryString();
const dataTemplates = ref(null);

const router = useRouter();
const formType = useFormType();
onBeforeRouteLeave((to, from, next) => {
  if (dataTemplates.value.onLeave) {
    dataTemplates.value
      .onLeave()
      .then(() => {
        next();
      })
      .catch(() => {
        next(false);
      });
  }
});
const onLeave = () => {
  if (dataTemplates.value.onLeave) {
    return dataTemplates.value.onLeave();
  }
};
defineExpose({
  onLeave,
});
</script>
