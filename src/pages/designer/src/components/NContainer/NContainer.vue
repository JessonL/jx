<template>
  <div class="n-container">
    <div class="n-header">
      <slot name="header"></slot>
    </div>
    <div class="n-body">
      <slot></slot>
    </div>
  </div>
</template>
<style lang="scss">
@import './index.scss';
</style>
