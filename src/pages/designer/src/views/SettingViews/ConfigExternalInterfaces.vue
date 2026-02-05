<template>
  <n-config-external-interfaces
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="formType"
  ></n-config-external-interfaces>
</template>

<script setup>
import { NConfigExternalInterfaces } from 'NoCodeCore';
import { getQueryString } from '../../utils/index';
import { useFormType } from '../../useFormType';

const queryObject = getQueryString();
const formType = useFormType();
</script>

<style lang="scss" scoped></style>
