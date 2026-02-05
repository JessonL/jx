<template>
  <n-field-control
    ref="fieldControl"
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-field-control>
</template>
<script setup>
import { NFieldControl } from 'NoCodeCore';
import { ref } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router/composables';
import { getQueryString } from '../../utils/index';
import { useFormType } from '../../useFormType';
const queryObject = getQueryString();
const fieldControl = ref(null);
const formType = useFormType();

const router = useRouter();

onBeforeRouteLeave((to, from, next) => {
  if (fieldControl.value.onLeave) {
    fieldControl.value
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
  if (fieldControl.value.onLeave) {
    return fieldControl.value.onLeave();
  }
};
defineExpose({
  onLeave,
});
</script>
