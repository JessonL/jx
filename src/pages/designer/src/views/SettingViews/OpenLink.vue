<template>
  <n-open-link
    ref="openLink"
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-open-link>
</template>
<script setup>
import { NOpenLink } from 'NoCodeCore';
import { ref } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router/composables';
import { getQueryString } from '../../utils/index';
import { useFormType } from '../../useFormType';

const queryObject = getQueryString();
const openLink = ref(null);
const formType = useFormType();

const router = useRouter();

onBeforeRouteLeave((to, from, next) => {
  if (openLink.value.onLeave) {
    openLink.value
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
  if (openLink.value.onLeave) {
    return openLink.value.onLeave();
  }
};
defineExpose({
  onLeave,
});
</script>
