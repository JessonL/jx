<template>
  <div class="http403">
    <img class="pic-403__parent" src="@/assets/img/403_images/console403.png" alt="403">
    <div class="content-403">{{ hussar_t({ key: 'common.403', fallbackStr: '页面403错误，暂时无权访问'}) }}</div>
  </div>
</template>

<script>
import { hussar_t } from 'hussar-i18n';
export default {
  name: 'Page404',
  computed: {
    message() {
      return hussar_t({ key: 'pageIndex.messageLog', fallbackStr: '网管说这个页面你不能进......' });
    }
  }
};
</script>

<style scoped lang="scss">
  .http403 {
    display: flex;
    height: 100%;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: #FFFFFF;
    box-shadow: 0 1px 5px 0 #121d6a33;
    border-radius: 4px;

    .content-403 {
      font-weight: 400;
      font-size: 14px;
      color: #A7A7A7;
      position: relative;
      bottom: 8px;
    }
  }
</style>
