<template>
  <n-data-title
    ref="dataTitle"
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-data-title>
</template>
<script setup>
import { ref, onMounted, getCurrentInstance } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router/composables';
import { NDataTitle } from 'NoCodeCore';
import { getQueryString } from '../../utils/index';
import { useFormType } from '../../useFormType';
const queryObject = getQueryString();
const dataTitle = ref(null);
const formType = useFormType();
const router = useRouter();

onBeforeRouteLeave((to, from, next) => {
  if (dataTitle.value.onLeave) {
    dataTitle.value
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
  if (dataTitle.value.onLeave) {
    return dataTitle.value.onLeave();
  }
};
defineExpose({
  onLeave,
});
</script>
