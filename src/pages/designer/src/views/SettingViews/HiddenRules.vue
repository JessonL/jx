<template>
  <n-hidden-rules
    ref="hiddenRules"
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-hidden-rules>
</template>
<script setup>
import { NHiddenRules } from 'NoCodeCore';
import { ref } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router/composables';
import { getQueryString } from '../../utils/index';
import { useFormType } from '../../useFormType';
const queryObject = getQueryString();
const hiddenRules = ref(null);
const formType = useFormType();
const router = useRouter();

onBeforeRouteLeave((to, from, next) => {
  if (hiddenRules.value.onLeave) {
    hiddenRules.value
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
  if (hiddenRules.value.onLeave) {
    return hiddenRules.value.onLeave();
  }
};
defineExpose({
  onLeave,
});
</script>
