<template>
  <n-message-push
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-message-push>
</template>

<script setup>
import { NMessagePush } from 'NoCodeCore';
import { getQueryString } from '../../utils/index';
import { useFormType } from '../../useFormType';
const queryObject = getQueryString();
const formType = useFormType();
</script>

<style lang="scss" scoped></style>
