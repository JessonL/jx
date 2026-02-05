<template>
  <n-custom-button
    ref="customButton"
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-custom-button>
</template>
<script setup>
import { NCustomButton } from 'NoCodeCore';
import { ref } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router/composables';
import { getQueryString } from '../../utils/index';
import { useFormType } from '../../useFormType';
const queryObject = getQueryString();
const customButton = ref(null);
const formType = useFormType();
const router = useRouter();

onBeforeRouteLeave((to, from, next) => {
  if (customButton.value.onLeave) {
    customButton.value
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
  if (customButton.value.onLeave) {
    return customButton.value.onLeave();
  }
};
defineExpose({
  onLeave,
});
</script>
