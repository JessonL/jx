<template>
  <div class="wscn-http404-container">
    <div class="wscn-http404">
      <img class="pic-404__parent" src="@/assets/img/404_images/console404.png" alt="404">
      <div class="content-404">
        <p class="err-404">{{ hussar_t({ key: 'common.404', fallbackStr: '页面404错误，暂时无法访问'}) }}</p>
        <p class="message-404">{{ hussar_t({ key: 'consoleView.error404', fallbackStr: '请检查您输入的网址是否正确，可点击下方按钮返回首页或者发送错误报告'}) }}</p>
      </div>
      <a href="" class="btn-reset">{{ hussar_t({ key: 'pageIndex.homePage', fallbackStr: '返回首页'}) }}</a>
    </div>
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

<style rel="stylesheet/scss" lang="scss" scoped>
.wscn-http404-container{
  height: 100%;
  background: #FFFFFF;
  box-shadow: 0 1px 5px 0 #121d6a33;
  border-radius: 4px;

  .wscn-http404 {
    display: flex;
    height: 100%;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    .content-404 {
      margin: 24px 0 24px 36px;

      .err-404 {
        font-weight: 400;
        font-size: 14px;
        color: #A7A7A7;
        padding: 0 0 8px;
      }

      .message-404 {
        font-weight: 400;
        font-size: 12px;
        color: #D1D1D1;
      }
    }
  }
}
</style>
