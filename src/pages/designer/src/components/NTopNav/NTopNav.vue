<template>
  <div class="n-top-nav">
    <div class="n-top-nav-left">
      <slot name="left" />
    </div>
    <div class="n-top-nav-center">
      <slot>
        <n-top-tab
          :active="tabActive"
          :formType="formType"
        />
      </slot>
    </div>
    <div class="n-top-nav-right">
      <slot name="right" />
    </div>
  </div>
</template>
<script setup>
import NTopTab from './NTopTab.vue';
defineProps({
  tabActive: {
    type: String,
    default: 'FormDesigner',
  },
  formType: {
    type: String,
    default: '0',
  },
});
</script>
<style lang="scss">
@import './index.scss';
</style>
