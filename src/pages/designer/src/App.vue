<template>
  <div
    id="app"
    :class="webClassName"
    class="jxdn-designer-app"
  >
    <router-view></router-view>
  </div>
</template>

<script>
// import { HZFrame } from 'NoCodeCore';
import { hussar_config_brand } from '@hussar/plugin-config-brand';
import { getConfigInfo } from 'hussar-base';

export default {
  name: 'App',
  components: {},
  data() {
    return {
      webClassName: '',
    };
  },
  computed: {
    homePageInfo() {
      return hussar_config_brand({ key: 'homePageInfo' });
    },
  },
  watch: {
    homePageInfo: {
      handler(layoutConf) {
        if (layoutConf) {
          // 设置浏览器标签页icon
          if (layoutConf?.relationIcon) {
            const api = process.env.VUE_APP_HUSSAR_DEFAULT_API;
            const relationIcon = api + '/sysBaseConfigFront/showPicture?id=' + layoutConf.relationIcon;
            document.getElementById('js-favicon').href = relationIcon;
          }
        }
      },
      immediate: true,
    },
  },
  methods: {
    isMac() {
      // let agent = navigator.userAgent.toLowerCase();
      const isMac = /macintosh|mac os x/i.test(navigator.userAgent);
      // chrome内核中含有safari，故判断是否为safari时，排除chrome
      const isSafari = navigator.userAgent.toLowerCase().indexOf('safari') > -1 && navigator.userAgent.toLowerCase().indexOf('chrome') <= -1;
      if (isMac) {
        // 如果是mac
        this.webClassName = 'webMac';
        if (isSafari) {
          // 如果是mac && safari浏览器
          this.webClassName = 'safari';
        }
      } else {
        this.webClassName = '';
      }
    },
  },
  async mounted() {
    this.isMac();
    await getConfigInfo();
  },
};
</script>

<style lang="scss">
html,
body {
  height: 100%;
  overflow: hidden;
}
body {
  margin: 0;
  .form-type-messageBox {
    color: red;
    .el-message-box__header {
      background: #f4f4f4;
      height: 32px;
      padding: 6px 16px;
      display: flex;
      align-items: center;

      .el-message-box__title {
        color: #333651;
        font-size: 14px;
      }
    }
    .el-message-box__content {
      .el-message-box__message {
        .form-reload-message {
          font-weight: 600;
          font-size: 14px;
          color: #333651;
        }
      }
    }
    .el-message-box__btns {
      .el-button {
        font-size: 14px;
        color: #ffffff;
        background: #348fe0;
        padding: 6px 9px;
      }
    }
  }
}
#app {
  width: 100%;
  height: 100%;
  min-width: 1000px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #212121;
  overflow: hidden;
}
</style>
