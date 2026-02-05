<template>
  <n-form-permissions
    ref="formPermissions"
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-form-permissions>
</template>
<script setup>
import { NFormPermissions } from 'NoCodeCore';
import { ref } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router/composables';
import { getQueryString } from '../../utils/index';
import { useFormType } from '../../useFormType';
const queryObject = getQueryString();
const formPermissions = ref(null);
const formType = useFormType();
const router = useRouter();
onBeforeRouteLeave((to, from, next) => {
  if (formPermissions.value.onLeave) {
    formPermissions.value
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
  if (formPermissions.value.onLeave) {
    return formPermissions.value.onLeave();
  }
};
defineExpose({
  onLeave,
});
</script>
