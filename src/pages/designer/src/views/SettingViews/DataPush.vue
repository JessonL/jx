<template>
  <n-data-push
    ref="dataPushRef"
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="queryObject.formType"
  ></n-data-push>
</template>
<script setup>
import { NDataPush } from 'NoCodeCore';
import { ref } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router/composables';
import { getQueryString } from '../../utils/index';
const queryObject = getQueryString();
const dataPushRef = ref(null);

onBeforeRouteLeave((to, from, next) => {
  if (dataPushRef.value.onLeave) {
    dataPushRef.value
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
  if (dataPushRef.value.onLeave) {
    return dataPushRef.value.onLeave();
  }
};
defineExpose({
  onLeave,
});
</script>
