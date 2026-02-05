<template>
  <n-link-list
    ref="linkList"
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-link-list>
</template>

<script setup>
import { NLinkList } from 'NoCodeCore';
import { ref } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router/composables';
import { getQueryString } from '../../utils/index';
import { useFormType } from '../../useFormType';
const queryObject = getQueryString();
const linkList = ref(null);
const formType = useFormType();

const router = useRouter();

onBeforeRouteLeave((to, from, next) => {
  if (linkList.value.onLeave) {
    linkList.value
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
  if (linkList.value.onLeave) {
    return linkList.value.onLeave();
  }
};
defineExpose({
  onLeave,
});
</script>
