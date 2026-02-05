<template>
  <n-data-fetch
    :app-id="queryObject.appId"
    :form-id="queryObject.formId"
    :form-type="queryObject.formType"
  ></n-data-fetch>
</template>

<script setup>
import { NDataFetch } from 'NoCodeCore';
import { getQueryString } from '../../utils/index';
const queryObject = getQueryString();
</script>

<style lang="scss" scoped></style>
