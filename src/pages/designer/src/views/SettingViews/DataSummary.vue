<template>
  <n-data-title-summary
    ref="dataTitleSummary"
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-data-title-summary>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router/composables';
import { getQueryString } from '../../utils/index';
import { NDataTitleSummary } from 'NoCodeCore';
import { useFormType } from '../../useFormType';
const queryObject = getQueryString();
const dataTitleSummary = ref(null);
const formType = useFormType();
const router = useRouter();

onBeforeRouteLeave((to, from, next) => {
  if (dataTitleSummary.value.onLeave) {
    dataTitleSummary.value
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
  if (dataTitleSummary.value.onLeave) {
    return dataTitleSummary.value.onLeave();
  }
};
defineExpose({
  onLeave,
});
</script>
