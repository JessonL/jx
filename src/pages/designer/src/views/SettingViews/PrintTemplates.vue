<template>
  <n-print-templates
    ref="printTemplates"
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-print-templates>
</template>
<script setup>
import { NPrintTemplates } from 'NoCodeCore';
import { ref } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router/composables';
import { getQueryString } from '../../utils/index';
import { useFormType } from '../../useFormType';
const queryObject = getQueryString();
const printTemplates = ref(null);

const router = useRouter();
const formType = useFormType();
onBeforeRouteLeave((to, from, next) => {
  if (printTemplates.value.onLeave) {
    printTemplates.value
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
  if (printTemplates.value.onLeave) {
    return printTemplates.value.onLeave();
  }
};
defineExpose({
  onLeave,
});
</script>
