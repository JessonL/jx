<template>
  <div class="b-top-nav">
    <div class="b-top-nav-left">
      <slot name="left" />
    </div>
    <div class="b-top-nav-center">
      <slot name="center" />
    </div>
    <div class="b-top-nav-right">
      <slot name="right" />
    </div>
  </div>
</template>
<script setup></script>
<style lang="scss">
@import './AppTopNav.scss';
</style>
