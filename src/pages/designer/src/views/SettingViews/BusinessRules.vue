<template>
  <n-business-rules
    ref="businessRules"
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-business-rules>
</template>
<script setup>
import { NBusinessRules } from 'NoCodeCore';
import { ref } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router/composables';
import { getQueryString } from '../../utils/index';
import { useFormType } from '../../useFormType';
const queryObject = getQueryString();
const businessRules = ref(null);
const formType = useFormType();

const router = useRouter();

onBeforeRouteLeave((to, from, next) => {
  if (businessRules.value.onLeave) {
    businessRules.value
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
  if (businessRules.value.onLeave) {
    return businessRules.value.onLeave();
  }
};
defineExpose({
  onLeave,
});
</script>
