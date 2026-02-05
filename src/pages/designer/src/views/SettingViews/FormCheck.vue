<template>
  <n-form-check
    ref="formCheckRef"
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-form-check>
</template>
<script setup>
import { NFormCheck } from 'NoCodeCore';
import { ref } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router/composables';
import { getQueryString } from '../../utils/index';
import { useFormType } from '../../useFormType';
const queryObject = getQueryString();
const formCheckRef = ref(null);
const formType = useFormType();
const router = useRouter();

onBeforeRouteLeave((to, from, next) => {
  console.log('onBeforeRouteLeave111');
  if (formCheckRef.value.onLeave) {
    formCheckRef.value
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
  console.log('onBeforeRouteLeave111');
  if (formCheckRef.value.onLeave) {
    return formCheckRef.value.onLeave();
  }
};
defineExpose({
  onLeave,
});
</script>
