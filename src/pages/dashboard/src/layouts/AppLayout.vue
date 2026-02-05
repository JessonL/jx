<template>
  <div class="app-layout">
    <div class="app-layout-header">
      <slot name="header"></slot>
    </div>
    <div class="app-layout-body">
      <slot></slot>
    </div>
  </div>
</template>
<style lang="scss">
@import './AppLayout.scss';
</style>
