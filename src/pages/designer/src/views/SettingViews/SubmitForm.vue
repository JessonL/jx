<template>
  <n-form-submit
    ref="submitForm"
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-form-submit>
</template>
<script setup>
import { NFormSubmit } from 'NoCodeCore';
import { ref } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router/composables';
import { getQueryString } from '../../utils/index';
import { useFormType } from '../../useFormType';
const queryObject = getQueryString();
const submitForm = ref(null);
const formType = useFormType();

const router = useRouter();

onBeforeRouteLeave((to, from, next) => {
  if (submitForm.value.onLeave) {
    submitForm.value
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
  if (submitForm.value.onLeave) {
    return submitForm.value.onLeave();
  }
};
defineExpose({
  onLeave,
});
</script>
